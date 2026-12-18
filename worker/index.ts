import { handleHealth, handleInquiry } from './inquiry';
import type { Env, ExecutionContext } from './inquiry';
import { handleInsights } from './insights';
import { handleScan } from './scan';

/**
 * Content-Security-Policy
 *
 * - 'self' + Cloudflare Turnstile(challenges.cloudflare.com)만 허용
 * - 웹폰트(Pretendard)는 jsDelivr CDN만 허용
 * - 인라인 스크립트/스타일은 허용하지 않음
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' https://challenges.cloudflare.com",
  "style-src 'self' https://cdn.jsdelivr.net",
  "font-src 'self' data: https://cdn.jsdelivr.net",
  "img-src 'self' data:",
  "connect-src 'self' https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'Content-Security-Policy': CONTENT_SECURITY_POLICY,
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Permitted-Cross-Domain-Policies': 'none',
};

/** 모든 응답(정적 자산·API 포함)에 보안 헤더를 강제로 덮어씌웁니다. */
function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);

  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return withSecurityHeaders(handleHealth(request, env));
    }

    if (url.pathname === '/api/inquiry' || url.pathname === '/api/contact') {
      return withSecurityHeaders(await handleInquiry(request, env, ctx));
    }

    if (url.pathname === '/api/insights') {
      return withSecurityHeaders(await handleInsights(request, ctx));
    }

    if (url.pathname === '/api/scan' || url.pathname === '/scan') {
      return withSecurityHeaders(await handleScan(request));
    }

    if (env.ASSETS) {
      return withSecurityHeaders(await env.ASSETS.fetch(request));
    }

    return withSecurityHeaders(
      new Response('Not Found', {
        status: 404,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      }),
    );
  },
};
