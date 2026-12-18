/**
 * GET /api/insights
 *
 * cert.tistory.com RSS를 서버에서 대신 가져와 CORS 문제 없이 JSON으로 제공합니다.
 * - 고정된 RSS URL만 사용 (SSRF 표면 없음)
 * - 5분~15분 캐시로 외부 호출 최소화
 * - 실패 시 502를 반환하고, 프론트엔드는 정적 fallback 데이터를 렌더링합니다.
 */

import type { InsightApiResponse, InsightItem } from '../shared/insights';
import type { ExecutionContext } from './inquiry';

const RSS_URL = 'https://cert.tistory.com/rss';
const BLOG_HOST = 'cert.tistory.com';
const MAX_ITEMS = 4;
const FETCH_TIMEOUT_MS = 5_000;
const CACHE_TTL_SECONDS = 900;
/** 응답 스키마가 바뀌면 올려서 이전 캐시를 우회합니다. */
const CACHE_KEY = 'https://certlab.internal/api/insights:v1';
const MAX_RSS_CHARS = 512_000;
const MAX_EXCERPT_CHARS = 160;

function json(
  body: InsightApiResponse,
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

function decodeEntities(value: string): string {
  return value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, code: string) =>
      String.fromCodePoint(Number.parseInt(code, 10)),
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    )
    .replace(/&amp;/g, '&');
}

function unwrapCdata(value: string): string {
  const match = value.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  return match ? match[1] : value;
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, ' ');
}

/** RSS 텍스트 → 표시 가능한 평문. Tistory의 이중 인코딩을 고려해 디코드 → 태그 제거 → 재디코드를 수행합니다. */
function toPlainText(value: string): string {
  const decoded = decodeEntities(decodeEntities(unwrapCdata(value)));
  const withoutTags = stripHtml(decoded);
  return decodeEntities(withoutTags).replace(/\s+/g, ' ').trim();
}

function toExcerpt(value: string, title: string, max: number): string {
  const text = toPlainText(value);
  const withoutTitle = title && text.startsWith(title)
    ? text.slice(title.length).trim()
    : text;
  return truncate(withoutTitle, max);
}

function readTag(block: string, tag: string): string {
  const pattern = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'i');
  return block.match(pattern)?.[1]?.trim() ?? '';
}

function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

/** RSS 링크는 같은 블로그의 HTTPS URL만 허용합니다. (javascript: 등 주입 차단) */
function normalizeLink(raw: string): string {
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== 'https:' || url.hostname !== BLOG_HOST) return '';
    return url.toString();
  } catch {
    return '';
  }
}

function parsePublishedAt(raw: string): string {
  if (!raw) return '';
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
}

export function parseRssItems(xml: string): InsightItem[] {
  const itemBlocks = [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)]
    .slice(0, MAX_ITEMS)
    .map((match) => match[1]);

  const items: InsightItem[] = [];

  for (const block of itemBlocks) {
    const title = toPlainText(readTag(block, 'title'));
    const link = normalizeLink(toPlainText(readTag(block, 'link')));
    if (!title || !link) continue;

    const rawDescription = readTag(block, 'description');
    const excerpt = toExcerpt(rawDescription, title, MAX_EXCERPT_CHARS);
    const category = toPlainText(readTag(block, 'category')) || '보안 인사이트';
    const guid = toPlainText(readTag(block, 'guid'));

    items.push({
      id: guid || link,
      title,
      link,
      excerpt,
      category,
      publishedAt: parsePublishedAt(toPlainText(readTag(block, 'pubDate'))),
    });
  }

  return items;
}

async function fetchInsights(): Promise<InsightItem[]> {
  const response = await fetch(RSS_URL, {
    headers: {
      Accept: 'application/rss+xml, application/xml;q=0.9, text/xml;q=0.8',
    },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`RSS responded with HTTP ${response.status}`);
  }

  const xml = (await response.text()).slice(0, MAX_RSS_CHARS);
  const items = parseRssItems(xml);

  if (items.length === 0) {
    throw new Error('RSS contained no readable items');
  }

  return items;
}

export async function handleInsights(
  request: Request,
  ctx: ExecutionContext,
): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return json(
      { success: false, message: '허용되지 않은 HTTP 메서드입니다.', items: [] },
      405,
      { Allow: 'GET, HEAD' },
    );
  }

  // Cache API는 요청 URL 기준으로 동작하므로 고정 키를 사용합니다.
  // caches.default는 Workers 전용 속성이라 DOM 타입에는 없어서 좁혀서 사용합니다.
  const cache = (caches as CacheStorage & { default?: Cache }).default;
  const cacheKey = new Request(CACHE_KEY, {
    method: 'GET',
  });

  const cached = cache ? await cache.match(cacheKey) : undefined;
  if (cached) {
    return cached;
  }

  try {
    const items = await fetchInsights();
    const body: InsightApiResponse = {
      success: true,
      message: 'ok',
      items,
      source: 'rss',
      fetchedAt: new Date().toISOString(),
    };

    const response = json(body, 200, {
      'Cache-Control': `public, max-age=${CACHE_TTL_SECONDS}`,
    });

    if (cache) {
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
    }
    return response;
  } catch (error) {
    console.error('[Insights] RSS fetch failed:', error);
    return json(
      {
        success: false,
        message: '인사이트를 불러오지 못했습니다.',
        items: [],
      },
      502,
      { 'Cache-Control': 'no-store' },
    );
  }
}
