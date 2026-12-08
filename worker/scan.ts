import { normalizeScanTarget } from '../shared/scan';
import type {
  ScanApiResponse,
  ScanFinding,
  ScanResult,
  ScanSeverity,
} from '../shared/scan';
import { checkRateLimit, getClientIp } from './rate-limit';

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60_000;
const FETCH_TIMEOUT_MS = 8_000;
const MAX_RESPONSE_HEADER_BYTES = 32_768;

function json(
  body: ScanApiResponse,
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * SSRF 방어: localhost, 사설/예약 IP, 내부 도메인, IPv6 리터럴을 차단합니다.
 * Cloudflare Worker는 사설망에 접근할 수 없지만, 방어를 이중으로 둡니다.
 */
function isBlockedHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, '');

  if (!host) return true;
  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host.endsWith('.arpa')
  ) {
    return true;
  }

  const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const octets = ipv4.slice(1).map(Number);
    if (octets.some((octet) => octet > 255)) return true;
    const [a, b] = octets;
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127) ||
      a >= 224
    );
  }

  // IPv6 리터럴은 보수적으로 전부 차단합니다.
  if (host.includes(':')) return true;

  // 단일 레이블 호스트(intranet 등) 차단.
  return !host.includes('.');
}

function evaluateHeaders(
  headers: Headers,
  url: URL,
  status: number,
): ScanFinding[] {
  const findings: ScanFinding[] = [];
  const hsts = headers.get('strict-transport-security');
  const csp = headers.get('content-security-policy');

  if (url.protocol !== 'https:') {
    findings.push({
      id: 'https',
      title: 'HTTPS 미사용',
      severity: 'high',
      status: 'fail',
      detail: '평문 HTTP로 응답합니다. 전 구간 TLS 적용이 필요합니다.',
    });
  } else {
    const maxAge = Number(hsts?.match(/max-age=(\d+)/i)?.[1] ?? 0);
    if (!hsts) {
      findings.push({
        id: 'hsts',
        title: 'HSTS 헤더 없음',
        severity: 'high',
        status: 'fail',
        detail: 'Strict-Transport-Security가 없어 다운그레이드 공격에 노출될 수 있습니다.',
      });
    } else if (maxAge < 15_552_000) {
      findings.push({
        id: 'hsts',
        title: 'HSTS max-age 부족',
        severity: 'medium',
        status: 'warn',
        detail: `max-age=${maxAge}입니다. 180일(15552000) 이상을 권장합니다.`,
      });
    } else {
      findings.push({
        id: 'hsts',
        title: 'HSTS 적용',
        severity: 'info',
        status: 'pass',
        detail: `max-age=${maxAge}로 HTTPS를 강제하고 있습니다.`,
      });
    }
  }

  if (!csp) {
    findings.push({
      id: 'csp',
      title: 'Content-Security-Policy 없음',
      severity: 'medium',
      status: 'fail',
      detail: 'XSS 완화를 위해 최소 default-src 기반 CSP를 적용하세요.',
    });
  } else if (/\bunsafe-(inline|eval)\b/i.test(csp)) {
    findings.push({
      id: 'csp',
      title: 'CSP에 unsafe-inline/eval 포함',
      severity: 'medium',
      status: 'warn',
      detail: "unsafe-inline 또는 unsafe-eval은 CSP의 XSS 완화 효과를 크게 줄입니다.",
    });
  } else {
    findings.push({
      id: 'csp',
      title: 'CSP 적용',
      severity: 'info',
      status: 'pass',
      detail: 'Content-Security-Policy가 설정되어 있습니다.',
    });
  }

  const frameAncestors = csp ? /frame-ancestors\s+[^;]+/i.test(csp) : false;
  if (!headers.get('x-frame-options') && !frameAncestors) {
    findings.push({
      id: 'frame',
      title: '클릭재킹 방어 없음',
      severity: 'medium',
      status: 'fail',
      detail: 'X-Frame-Options 또는 CSP frame-ancestors 설정이 필요합니다.',
    });
  } else {
    findings.push({
      id: 'frame',
      title: '클릭재킹 방어 적용',
      severity: 'info',
      status: 'pass',
      detail: 'X-Frame-Options 또는 frame-ancestors로 임베드를 제한하고 있습니다.',
    });
  }

  if (headers.get('x-content-type-options')?.toLowerCase() !== 'nosniff') {
    findings.push({
      id: 'nosniff',
      title: 'X-Content-Type-Options 미설정',
      severity: 'low',
      status: 'fail',
      detail: 'MIME 스니핑 방지를 위해 nosniff를 설정하세요.',
    });
  }

  if (!headers.get('referrer-policy')) {
    findings.push({
      id: 'referrer',
      title: 'Referrer-Policy 미설정',
      severity: 'low',
      status: 'fail',
      detail: 'strict-origin-when-cross-origin 이상을 권장합니다.',
    });
  }

  if (!headers.get('permissions-policy')) {
    findings.push({
      id: 'permissions',
      title: 'Permissions-Policy 미설정',
      severity: 'low',
      status: 'warn',
      detail: '카메라·마이크·위치 등 불필요한 브라우저 권한을 명시적으로 차단하세요.',
    });
  }

  const server = headers.get('server') ?? '';
  if (/\d+\.\d+/.test(server)) {
    findings.push({
      id: 'server',
      title: '서버 버전 정보 노출',
      severity: 'low',
      status: 'warn',
      detail: `Server 헤더에 버전으로 보이는 값이 있습니다: ${server.slice(0, 60)}`,
    });
  }

  const poweredBy = headers.get('x-powered-by');
  if (poweredBy) {
    findings.push({
      id: 'powered-by',
      title: 'X-Powered-By 노출',
      severity: 'low',
      status: 'warn',
      detail: `기술 스택이 노출됩니다: ${poweredBy.slice(0, 60)}`,
    });
  }

  const cookie = headers.get('set-cookie');
  if (cookie) {
    const lower = cookie.toLowerCase();
    if (!lower.includes('secure') || !lower.includes('httponly')) {
      findings.push({
        id: 'cookie',
        title: '쿠키 보안 속성 누락',
        severity: 'medium',
        status: 'fail',
        detail: 'Set-Cookie에 Secure 또는 HttpOnly 속성이 빠져 있습니다.',
      });
    }
  }

  if (status >= 300 && status < 400) {
    findings.push({
      id: 'redirect',
      title: '리다이렉트 응답',
      severity: 'info',
      status: 'warn',
      detail: '리다이렉트 대상은 SSRF 방지를 위해 자동 추적하지 않았습니다.',
    });
  } else if (status >= 500) {
    findings.push({
      id: 'server-error',
      title: '서버 오류 응답',
      severity: 'medium',
      status: 'fail',
      detail: `대상 서버가 HTTP ${status}로 응답했습니다.`,
    });
  }

  return findings;
}

const PENALTIES: Record<ScanSeverity, { fail: number; warn: number }> = {
  high: { fail: 20, warn: 10 },
  medium: { fail: 10, warn: 5 },
  low: { fail: 4, warn: 2 },
  info: { fail: 0, warn: 0 },
};

function scoreFindings(findings: ScanFinding[]): { score: number; grade: ScanResult['grade'] } {
  const deducted = findings.reduce((total, finding) => {
    if (finding.status === 'pass') return total;
    const penalty = PENALTIES[finding.severity];
    return total + (finding.status === 'fail' ? penalty.fail : penalty.warn);
  }, 0);
  const score = Math.max(0, Math.min(100, 100 - deducted));
  const grade: ScanResult['grade'] =
    score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : 'D';

  return { score, grade };
}

export async function handleScan(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return json(
      { success: false, message: '허용되지 않은 HTTP 메서드입니다.' },
      405,
      { Allow: 'POST' },
    );
  }

  const clientIp = getClientIp(request);
  const limit = checkRateLimit(
    `scan:${clientIp}`,
    RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS,
  );

  if (limit.limited) {
    return json(
      { success: false, message: '점검 요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.' },
      429,
      { 'Retry-After': String(limit.retryAfter) },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return json({ success: false, message: '유효하지 않은 JSON 본문입니다.' }, 400);
  }

  const target = normalizeScanTarget(isRecord(rawBody) ? rawBody.url : undefined);
  if (!target.ok) {
    return json({ success: false, message: target.message }, 400);
  }

  const parsed = new URL(target.url);
  if (isBlockedHostname(parsed.hostname)) {
    return json(
      { success: false, message: '내부·사설 주소는 점검할 수 없습니다.' },
      400,
    );
  }

  let response: Response;
  try {
    response = await fetch(parsed.toString(), {
      method: 'GET',
      redirect: 'manual',
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: {
        Accept: 'text/html,application/xhtml+xml',
        'User-Agent': 'CertLab-PublicScan/1.0 (+https://certlab.gimjonghwan319.workers.dev)',
      },
    });
  } catch (error) {
    const aborted = error instanceof Error && error.name === 'AbortError';
    return json(
      {
        success: false,
        message: aborted
          ? '대상 서버 응답이 지연되어 점검을 중단했습니다.'
          : '대상 서버에 연결할 수 없습니다. 주소와 방화벽 설정을 확인해 주세요.',
      },
      502,
    );
  }

  const headerBytes = [...response.headers].reduce(
    (total, [name, value]) => total + name.length + value.length,
    0,
  );
  if (headerBytes > MAX_RESPONSE_HEADER_BYTES) {
    return json(
      { success: false, message: '대상 서버의 응답 헤더가 비정상적으로 큽니다.' },
      502,
    );
  }

  const findings = evaluateHeaders(response.headers, parsed, response.status);
  const { score, grade } = scoreFindings(findings);

  const result: ScanResult = {
    target: parsed.toString(),
    finalStatus: response.status,
    score,
    grade,
    findings,
    checkedAt: new Date().toISOString(),
  };

  return json({
    success: true,
    ok: true,
    message: '공개 노출면 점검이 완료되었습니다.',
    result,
  });
}
