/**
 * Cloudflare Turnstile 서버 검증.
 *
 * - TURNSTILE_SECRET_KEY가 없으면 검증을 건너뛰고 경고 로그만 남깁니다.
 *   (로컬 개발/초기 배포에서 문의 접수가 막히지 않도록)
 * - 토큰이 없거나 검증에 실패하면 요청을 거부합니다.
 * - siteverify 호출 자체가 실패하면 fail-closed로 거부합니다.
 */

const SITEVERIFY_URL =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export interface TurnstileEnv {
  TURNSTILE_SECRET_KEY?: string;
}

export interface TurnstileVerifyResult {
  success: boolean;
  /** 시크릿 키 미설정으로 검증을 생략했는지 여부. */
  skipped: boolean;
  errorCodes: string[];
}

interface SiteverifyResponse {
  success: boolean;
  'error-codes'?: string[];
  challenge_ts?: string;
  hostname?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseSiteverifyResponse(value: unknown): SiteverifyResponse {
  if (!isRecord(value)) return { success: false };

  const errorCodes = Array.isArray(value['error-codes'])
    ? value['error-codes'].filter((code): code is string => typeof code === 'string')
    : undefined;

  return {
    success: value.success === true,
    ...(errorCodes ? { 'error-codes': errorCodes } : {}),
  };
}

export async function verifyTurnstile(
  env: TurnstileEnv,
  token: string,
  clientIp: string,
): Promise<TurnstileVerifyResult> {
  const secret = env.TURNSTILE_SECRET_KEY?.trim();

  if (!secret) {
    console.warn(
      '[Turnstile] TURNSTILE_SECRET_KEY가 설정되지 않아 캡차 검증을 건너뜁니다. 운영 배포 전에 반드시 설정하세요.',
    );
    return { success: true, skipped: true, errorCodes: [] };
  }

  if (!token) {
    return {
      success: false,
      skipped: false,
      errorCodes: ['missing-input-response'],
    };
  }

  const body = new URLSearchParams({ secret, response: token });
  if (clientIp && clientIp !== 'unknown') {
    body.set('remoteip', clientIp);
  }

  try {
    const response = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      body,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });

    if (!response.ok) {
      console.error('[Turnstile] siteverify HTTP error:', response.status);
      return { success: false, skipped: false, errorCodes: ['internal-error'] };
    }

    const result = parseSiteverifyResponse(await response.json());

    if (!result.success) {
      console.warn('[Turnstile] verification failed:', result['error-codes']);
    }

    return {
      success: result.success,
      skipped: false,
      errorCodes: result['error-codes'] ?? [],
    };
  } catch (error) {
    console.error('[Turnstile] siteverify unreachable:', error);
    return { success: false, skipped: false, errorCodes: ['internal-error'] };
  }
}
