// Telegram inquiry relay.
//
// NOTE: these are committed to the repository. That is intentional for this
// project (private repo) so the inquiry form works without extra dashboard
// setup, but it does mean anyone with repo access can control this bot.
// To remove the credentials from source, delete the two constants below and
// set TELEGRAM_TOKEN / TELEGRAM_CHAT_ID as Worker environment variables
// instead — those env values take precedence when present.
const TELEGRAM_TOKEN = '8588182918:AAEol3-7WCPU22020bhwsdgFMjUSTNGTqCo';
const TELEGRAM_CHAT_ID = '7220628007';

const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 4000;
const MAX_SERVICE = 120;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;

const attempts = new Map();

function tooManyRequests(retryAfterSeconds) {
  return new Response(JSON.stringify({ error: 'rate_limited' }), {
    status: 429,
    headers: {
      'Content-Type': 'application/json',
      'Retry-After': String(retryAfterSeconds),
    },
  });
}

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX) {
    attempts.set(ip, recent);
    return Math.ceil((RATE_LIMIT_WINDOW_MS - (now - recent[0])) / 1000);
  }

  recent.push(now);
  attempts.set(ip, recent);
  return 0;
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

/**
 * POST /api/inquiry -> forwards the inquiry to the owner's Telegram chat.
 */
export async function handleInquiry(request, env) {
  const token = env?.TELEGRAM_TOKEN || TELEGRAM_TOKEN;
  const chatId = env?.TELEGRAM_CHAT_ID || TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return json({ error: 'not_configured' }, 500);
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';

  const retryAfter = isRateLimited(ip);
  if (retryAfter > 0) {
    return tooManyRequests(retryAfter);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  const name = clean(payload?.name, MAX_NAME);
  const email = clean(payload?.email, MAX_EMAIL);
  const message = clean(payload?.message, MAX_MESSAGE);
  const service = clean(payload?.service, MAX_SERVICE);

  if (!name || !email || !message) {
    return json({ error: 'missing_fields' }, 400);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: 'invalid_email' }, 400);
  }

  const lines = [
    '<b>📩 새로운 문의</b>',
    '',
    `<b>성함 / 기업명</b>: ${escapeHtml(name)}`,
    `<b>이메일</b>: ${escapeHtml(email)}`,
  ];

  if (service) {
    lines.push(`<b>관심 상품</b>: ${escapeHtml(service)}`);
  }

  lines.push('', '<b>문의 내용</b>', escapeHtml(message));

  const text = lines.join('\n');

  let response;
  try {
    response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });
  } catch {
    return json({ error: 'telegram_unreachable' }, 502);
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    console.error('telegram send failed:', response.status, detail);
    return json({ error: 'telegram_failed' }, 502);
  }

  return json({ ok: true });
}
