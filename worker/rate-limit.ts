/**
 * Cloudflare Workers 인스턴스 단위 인메모리 레이트 리밋.
 * 여러 isolate에 걸친 전역 제한은 아니므로, 1차 방어선으로만 사용합니다.
 */

interface Bucket {
  hits: number[];
}

const buckets = new Map<string, Bucket>();
const MAX_TRACKED_KEYS = 1_000;

const IPV4_PATTERN = /^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/;
const IPV6_PATTERN = /^[0-9a-fA-F:]{2,45}$/;

/**
 * 신뢰할 수 있는 클라이언트 IP를 반환합니다.
 * Cloudflare가 주입한 CF-Connecting-IP만 사용하고, 형식이 이상하면
 * 공용 버킷('unknown')으로 묶어 헤더 스푸핑 우회를 막습니다.
 */
export function getClientIp(request: Request): string {
  const raw = request.headers.get('CF-Connecting-IP')?.trim() ?? '';
  if (!raw || raw.length > 64) return 'unknown';
  if (IPV4_PATTERN.test(raw)) return raw;
  if (raw.includes(':') && IPV6_PATTERN.test(raw)) return raw;
  return 'unknown';
}

export interface RateLimitResult {
  limited: boolean;
  retryAfter: number;
}

/**
 * 슬라이딩 윈도우 방식의 기본 레이트 리밋.
 * 키는 `${route}:${ip}` 형태로 라우트별 버킷을 분리해 사용합니다.
 */
export function checkRateLimit(
  key: string,
  max = 5,
  windowMs = 60_000,
): RateLimitResult {
  const now = Date.now();
  const hits = (buckets.get(key)?.hits ?? []).filter((time) => now - time < windowMs);

  if (hits.length >= max) {
    buckets.set(key, { hits });
    return {
      limited: true,
      retryAfter: Math.max(1, Math.ceil((windowMs - (now - hits[0])) / 1000)),
    };
  }

  hits.push(now);
  buckets.set(key, { hits });

  if (buckets.size > MAX_TRACKED_KEYS) {
    for (const [bucketKey, bucket] of buckets) {
      if (bucket.hits.every((time) => now - time >= windowMs)) {
        buckets.delete(bucketKey);
      }
    }
  }

  return { limited: false, retryAfter: 0 };
}

/**
 * 브라우저 기반 요청의 Origin이 현재 호스트와 같은지 확인합니다.
 * Origin이 없는 서버 간 호출(curl, webhook)은 통과시킵니다.
 */
export function hasTrustedOrigin(request: Request): boolean {
  const origin = request.headers.get('Origin');
  if (!origin) return true;

  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}
