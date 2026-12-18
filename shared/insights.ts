/**
 * 보안 블로그(cert.tistory.com) 최신 칼럼 타입.
 * Worker가 RSS를 파싱해 내려주고, 프론트엔드는 실패 시 정적 fallback을 사용합니다.
 */

export interface InsightItem {
  id: string;
  title: string;
  link: string;
  excerpt: string;
  category: string;
  /** ISO 8601 문자열. 파싱 불가 시 빈 문자열. */
  publishedAt: string;
}

export interface InsightApiResponse {
  success: boolean;
  message: string;
  items: InsightItem[];
  source?: 'rss';
  fetchedAt?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isInsightItem(value: unknown): value is InsightItem {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.link === 'string' &&
    typeof value.excerpt === 'string' &&
    typeof value.category === 'string' &&
    typeof value.publishedAt === 'string'
  );
}

export function isInsightApiResponse(value: unknown): value is InsightApiResponse {
  if (!isRecord(value)) return false;
  return (
    typeof value.success === 'boolean' &&
    typeof value.message === 'string' &&
    Array.isArray(value.items) &&
    value.items.every(isInsightItem)
  );
}
