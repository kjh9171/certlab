import {
  INQUIRY_TYPE_LABELS,
  escapeHtml,
  readTurnstileToken,
  validateInquiry,
} from '../shared/inquiry';
import type { InquiryApiResponse, SanitizedInquiry } from '../shared/inquiry';
import { checkRateLimit, getClientIp, hasTrustedOrigin } from './rate-limit';
import { verifyTurnstile } from './turnstile';

export interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS?: AssetFetcher;
  TELEGRAM_BOT_TOKEN?: string;
  /** @deprecated Legacy alias used by the previous deployment. */
  TELEGRAM_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  RESEND_API_KEY?: string;
  ALERT_TO_EMAIL?: string;
  ALERT_FROM_EMAIL?: string;
  WEBHOOK_URL?: string;
  /** Cloudflare Turnstile 시크릿 키. 미설정 시 검증을 건너뛰고 경고 로그를 남깁니다. */
  TURNSTILE_SECRET_KEY?: string;
  /** Optional bearer token for GET /api/health when set. */
  DIAGNOSTIC_TOKEN?: string;
}

export interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

const SUCCESS_MESSAGE =
  '20분 인증 사전 진단 신청이 접수되었습니다. 영업일 기준 1일 이내에 연락드리겠습니다.';
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const MAX_BODY_BYTES = 16_384;

function json(
  body: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function hasHoneypotValue(raw: unknown): boolean {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return false;
  const value = (raw as Record<string, unknown>).website;
  return typeof value === 'string' && value.trim().length > 0;
}

function buildWebhookPayload(
  webhookUrl: string,
  data: SanitizedInquiry,
  clientIp: string,
): Record<string, unknown> {
  const receivedAt = new Date().toISOString();
  const summary = [
    '[CertLab] 신규 상담 접수',
    `• 회사명: ${data.company}`,
    `• 업무용 이메일: ${data.email}`,
    `• 문의 유형: ${INQUIRY_TYPE_LABELS[data.inquiryType]}`,
    `• 문의 내용: ${data.message || '(별도 기재 내용 없음)'}`,
    `• 접속 IP: ${escapeHtml(clientIp)}`,
    `• 접수 시각: ${receivedAt}`,
  ].join('\n');

  let host = '';
  try {
    host = new URL(webhookUrl).hostname.toLowerCase();
  } catch {
    // URL 형식이 아니면 일반 JSON 페이로드로 전송합니다.
  }

  if (host === 'discord.com' || host.endsWith('.discord.com') || host === 'discordapp.com') {
    return { content: summary };
  }

  if (host === 'hooks.slack.com' || host.endsWith('.slack.com')) {
    return { text: summary };
  }

  return {
    source: 'certlab-vciso',
    ...data,
    clientIp,
    receivedAt,
  };
}

async function sendGenericWebhook(
  env: Env,
  data: SanitizedInquiry,
  clientIp: string,
): Promise<void> {
  if (!env.WEBHOOK_URL) return;

  try {
    const response = await fetch(env.WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildWebhookPayload(env.WEBHOOK_URL, data, clientIp)),
    });

    if (!response.ok) {
      console.error('[Webhook Error]', response.status);
    }
  } catch (error) {
    console.error('[Webhook Unreachable]', error);
  }
}

function getTelegramCredentials(env: Env): { token?: string; chatId?: string } {
  return {
    token: env.TELEGRAM_BOT_TOKEN ?? env.TELEGRAM_TOKEN,
    chatId: env.TELEGRAM_CHAT_ID,
  };
}

function readTelegramError(detail: string): string {
  try {
    const parsed: unknown = JSON.parse(detail);
    if (typeof parsed === 'object' && parsed !== null) {
      const description = (parsed as Record<string, unknown>).description;
      if (typeof description === 'string') return description;
    }
  } catch {
    // The response was not JSON; fall back to the raw body.
  }
  return detail;
}

async function sendTelegramAlert(
  env: Env,
  data: SanitizedInquiry,
  clientIp: string,
): Promise<void> {
  const { token, chatId } = getTelegramCredentials(env);

  if (!token || !chatId) {
    console.error(
      '[Telegram Config Missing] TELEGRAM_BOT_TOKEN (or TELEGRAM_TOKEN) and TELEGRAM_CHAT_ID must be set in the Workers environment.',
      { hasToken: Boolean(token), hasChatId: Boolean(chatId) },
    );
    return;
  }

  const text = [
    '🛡️ <b>[CertLab] 신규 무료 진단/상담 접수</b>',
    '',
    `• <b>회사명:</b> ${data.company}`,
    `• <b>업무용 이메일:</b> ${data.email}`,
    `• <b>문의 유형:</b> <code>${INQUIRY_TYPE_LABELS[data.inquiryType]}</code>`,
    '• <b>문의 내용:</b>',
    `<pre>${data.message || '(별도 기재 내용 없음)'}</pre>`,
    `🌐 <i>접속 IP: ${escapeHtml(clientIp)}</i>`,
  ].join('\n');

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      console.error(
        '[Telegram Alert Error]',
        response.status,
        readTelegramError(detail),
      );
    }
  } catch (error) {
    console.error('[Telegram Unreachable]', error);
  }
}

async function sendResendEmailAlert(
  env: Env,
  data: SanitizedInquiry,
  clientIp: string,
): Promise<void> {
  if (!env.RESEND_API_KEY || !env.ALERT_TO_EMAIL) return;

  const fromAddress = env.ALERT_FROM_EMAIL ?? 'CertLab vCISO <onboarding@resend.dev>';
  const htmlBody = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Pretendard',sans-serif;background:#09090B;color:#FAFAFA;padding:32px;border:1px solid #27272A;">
      <p style="font-size:12px;letter-spacing:0.12em;color:#A1A1AA;margin:0 0 8px;">CERTLAB vCISO INQUIRY</p>
      <h2 style="margin:0 0 24px;font-size:20px;border-bottom:1px solid #27272A;padding-bottom:16px;">
        신규 보안 진단 및 구독 상담이 접수되었습니다
      </h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.6;">
        <tr><td style="padding:8px 0;color:#A1A1AA;width:110px;">회사명</td><td style="padding:8px 0;font-weight:600;">${data.company}</td></tr>
        <tr><td style="padding:8px 0;color:#A1A1AA;">업무용 이메일</td><td style="padding:8px 0;">${data.email}</td></tr>
        <tr><td style="padding:8px 0;color:#A1A1AA;">문의 유형</td><td style="padding:8px 0;color:#34D399;font-weight:600;">${INQUIRY_TYPE_LABELS[data.inquiryType]}</td></tr>
        <tr><td style="padding:8px 0;color:#A1A1AA;">접속 IP</td><td style="padding:8px 0;color:#71717A;">${escapeHtml(clientIp)}</td></tr>
      </table>
      <div style="margin-top:20px;padding:16px;background:#111114;border:1px solid #27272A;">
        <div style="font-size:12px;color:#A1A1AA;margin-bottom:8px;">문의 및 고민사항</div>
        <div style="white-space:pre-wrap;font-size:14px;line-height:1.6;">${data.message || '(별도 기재 내용 없음)'}</div>
      </div>
    </div>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [env.ALERT_TO_EMAIL],
        reply_to: data.email,
        subject: `[CertLab 상담접수] ${data.company} (${INQUIRY_TYPE_LABELS[data.inquiryType]})`,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      console.error('[Resend Email Error]', response.status, detail);
    }
  } catch (error) {
    console.error('[Resend Unreachable]', error);
  }
}

export interface NotificationStatus {
  telegram: {
    configured: boolean;
    hasToken: boolean;
    hasChatId: boolean;
  };
  resend: {
    configured: boolean;
    hasApiKey: boolean;
    hasRecipient: boolean;
  };
  webhook: {
    configured: boolean;
  };
  turnstile: {
    configured: boolean;
  };
}

export interface HealthResponse extends InquiryApiResponse {
  notifications: NotificationStatus;
  timestamp: string;
}

export function getNotificationStatus(env: Env): NotificationStatus {
  const { token, chatId } = getTelegramCredentials(env);

  return {
    telegram: {
      configured: Boolean(token && chatId),
      hasToken: Boolean(token),
      hasChatId: Boolean(chatId),
    },
    resend: {
      configured: Boolean(env.RESEND_API_KEY && env.ALERT_TO_EMAIL),
      hasApiKey: Boolean(env.RESEND_API_KEY),
      hasRecipient: Boolean(env.ALERT_TO_EMAIL),
    },
    webhook: {
      configured: Boolean(env.WEBHOOK_URL),
    },
    turnstile: {
      configured: Boolean(env.TURNSTILE_SECRET_KEY),
    },
  };
}

/**
 * GET /api/health
 *
 * Reports which notification channels are configured without exposing any
 * secret values. When DIAGNOSTIC_TOKEN is set, callers must send
 * `Authorization: Bearer <token>`.
 */
export function handleHealth(request: Request, env: Env): Response {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return json(
      { success: false, message: '허용되지 않은 HTTP 메서드입니다.' },
      405,
      { Allow: 'GET, HEAD' },
    );
  }

  if (env.DIAGNOSTIC_TOKEN) {
    const authorization = request.headers.get('Authorization') ?? '';
    if (authorization !== `Bearer ${env.DIAGNOSTIC_TOKEN}`) {
      return json({ success: false, message: '진단 엔드포인트 인증이 필요합니다.' }, 401);
    }
  }

  const body: HealthResponse = {
    success: true,
    message: 'ok',
    notifications: getNotificationStatus(env),
    timestamp: new Date().toISOString(),
  };

  return json(body);
}

export async function handleInquiry(
  request: Request,
  env: Env,
  ctx: ExecutionContext,
): Promise<Response> {
  if (request.method !== 'POST') {
    return json(
      { success: false, message: '허용되지 않은 HTTP 메서드입니다.' },
      405,
      { Allow: 'POST' },
    );
  }

  if (!hasTrustedOrigin(request)) {
    return json({ success: false, message: '허용되지 않은 출처의 요청입니다.' }, 403);
  }

  const contentType = request.headers.get('Content-Type')?.toLowerCase() ?? '';
  if (!contentType.startsWith('application/json')) {
    return json(
      { success: false, message: 'Content-Type은 application/json이어야 합니다.' },
      415,
    );
  }

  const clientIp = getClientIp(request);
  const limit = checkRateLimit(
    `inquiry:${clientIp}`,
    RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS,
  );

  if (limit.limited) {
    return json(
      {
        success: false,
        message: '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
      },
      429,
      { 'Retry-After': String(limit.retryAfter) },
    );
  }

  const rawText = await request.text();
  if (rawText.length > MAX_BODY_BYTES) {
    return json({ success: false, message: '요청 본문이 너무 큽니다.' }, 413);
  }

  let rawBody: unknown;
  try {
    rawBody = JSON.parse(rawText) as unknown;
  } catch {
    return json({ success: false, message: '유효하지 않은 JSON 본문입니다.' }, 400);
  }

  if (hasHoneypotValue(rawBody)) {
    return json({ success: true, ok: true, message: SUCCESS_MESSAGE });
  }

  const validation = validateInquiry(rawBody);

  if (!validation.valid || !validation.sanitized) {
    const firstError =
      Object.values(validation.errors)[0] ??
      validation.formError ??
      '입력값을 확인해 주세요.';

    return json({ success: false, message: firstError }, 400);
  }

  const sanitized = validation.sanitized;

  // 캡차 검증: 시크릿 키가 없으면 경고 로그만 남기고 통과합니다.
  const turnstile = await verifyTurnstile(
    env,
    readTurnstileToken(rawBody),
    clientIp,
  );

  if (!turnstile.success) {
    return json(
      {
        success: false,
        message:
          '보안 확인(캡차)에 실패했습니다. 페이지를 새로고침한 뒤 다시 시도해 주세요.',
      },
      400,
    );
  }

  ctx.waitUntil(
    Promise.allSettled([
      sendGenericWebhook(env, sanitized, clientIp),
      sendTelegramAlert(env, sanitized, clientIp),
      sendResendEmailAlert(env, sanitized, clientIp),
    ]).then((results) => {
      for (const result of results) {
        if (result.status === 'rejected') {
          console.error('[Notification Failed]', result.reason);
        }
      }
    }),
  );

  return json({ success: true, ok: true, message: SUCCESS_MESSAGE });
}
