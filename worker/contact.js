// Telegram inquiry relay for SECULAB /api/contact
const FALLBACK_TOKEN = '8588182918:AAEol3-7WCPU22020bhwsdgFMjUSTNGTqCo';
const FALLBACK_CHAT_ID = '7220628007';

const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 4000;
const MAX_COMPANY = 120;
const MAX_INTEREST = 120;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;

const attempts = new Map();
const recentSubmissions = new Map();
const SUBMISSION_DEDUP_MS = 60_000;

function tooManyRequests(retryAfterSeconds) {
  return new Response(JSON.stringify({ success: false, error: 'rate_limited' }), {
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
  return String(value)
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

export async function handleContact(request, env) {
  const token = env?.TELEGRAM_BOT_TOKEN || FALLBACK_TOKEN;
  const chatId = env?.TELEGRAM_CHAT_ID || FALLBACK_CHAT_ID;

  if (!token || !chatId) {
    return json({ success: false, error: 'not_configured' }, 500);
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
    return json({ success: false, error: 'invalid_json' }, 400);
  }

  const interests = Array.isArray(payload?.interests)
    ? payload.interests.map((v) => clean(v, MAX_INTEREST)).filter(Boolean)
    : [];
  const company = clean(payload?.company, MAX_COMPANY);
  const name = clean(payload?.name, MAX_NAME);
  const phone = clean(payload?.phone, MAX_NAME);
  const email = clean(payload?.email, MAX_EMAIL);
  const message = clean(payload?.message, MAX_MESSAGE);
  const submissionId = clean(payload?.submissionId, 64);

  if (!company || !name || !phone || !email || !message) {
    return json({ success: false, error: 'missing_fields' }, 400);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ success: false, error: 'invalid_email' }, 400);
  }

  if (submissionId) {
    const now = Date.now();
    const last = recentSubmissions.get(submissionId);
    if (last && now - last < SUBMISSION_DEDUP_MS) {
      return json({ success: true, deduplicated: true });
    }
    recentSubmissions.set(submissionId, now);
    // cleanup old
    for (const [k, v] of recentSubmissions) {
      if (now - v > SUBMISSION_DEDUP_MS) recentSubmissions.delete(k);
    }
  }

  const lines = [
    '<b>📩 SECULAB 새로운 문의</b>',
    '',
  ];
  if (interests.length) {
    lines.push(`<b>관심 분야</b>: ${escapeHtml(interests.join(', '))}`);
  }
  lines.push(`<b>회사명 / 기관명</b>: ${escapeHtml(company)}`);
  lines.push(`<b>담당자</b>: ${escapeHtml(name)}`);
  lines.push(`<b>연락처</b>: ${escapeHtml(phone)}`);
  lines.push(`<b>이메일</b>: ${escapeHtml(email)}`);
  lines.push('');
  lines.push('<b>문의 내용</b>');
  lines.push(escapeHtml(message));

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
    return json({ success: false, error: 'telegram_unreachable' }, 502);
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    console.error('telegram send failed:', response.status, detail);
    return json({ success: false, error: 'telegram_failed' }, 502);
  }

  return json({ success: true });
}
