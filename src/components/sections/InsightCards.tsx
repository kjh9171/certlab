import { useEffect, useState } from 'react';
import { isInsightApiResponse } from '../../../shared/insights';
import type { InsightItem } from '../../../shared/insights';
import { FALLBACK_INSIGHTS } from '../../data/insightsFallback';
import { SectionIntro } from '../enterprise/SectionIntro';

/** 아카이브 리스트에 어울리는 고정폭 날짜 표기: 2026.10.15 */
function formatDate(value: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10).replaceAll('-', '.');
}

export function InsightCards() {
  const [items, setItems] = useState<InsightItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const load = async (): Promise<void> => {
      try {
        const response = await fetch('/api/insights', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data: unknown = await response.json();
        if (!isInsightApiResponse(data) || !data.success || data.items.length === 0) {
          throw new Error('Unexpected insights response');
        }

        if (active) setItems(data.items);
      } catch (error) {
        // RSS 실시간 파싱 실패 시 정적 JSON fallback으로 렌더링합니다.
        if (controller.signal.aborted) return;
        console.warn('[Insights] 최신 글을 불러오지 못해 fallback을 표시합니다.', error);
        if (active) setItems(FALLBACK_INSIGHTS);
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <section
      id="insights"
      aria-labelledby="insights-title"
      className="border-b border-line bg-page py-24 lg:py-28"
    >
      <div className="shell">
        <SectionIntro
          eyebrow="Insight"
          titleId="insights-title"
          title="보안 인사이트"
          description="인증과 개인정보, AI 보안 현장에서 얻은 칼럼을 cert.tistory.com에 기록합니다."
        />

        <div className="mt-12 border-t border-line lg:mt-16">
          {loading
            ? Array.from({ length: 4 }, (_, index) => (
                <div
                  key={`skeleton-${index}`}
                  className="grid gap-x-8 gap-y-2 border-b border-line py-5 sm:grid-cols-[120px_1fr]"
                  aria-hidden="true"
                >
                  <div className="skeleton h-3 w-20" />
                  <div>
                    <div className="skeleton h-4 w-3/4" />
                    <div className="skeleton mt-2 h-3 w-1/2" />
                  </div>
                </div>
              ))
            : items.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-x-8 gap-y-2 border-b border-line py-5 sm:grid-cols-[120px_1fr_auto] sm:items-baseline"
                >
                  <span className="font-mono text-[10px] tabular-nums text-muted">
                    {formatDate(item.publishedAt)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-medium tracking-[-0.01em] text-ink transition-colors duration-150 group-hover:text-brand">
                      {item.title}
                    </span>
                    <span className="mt-1 line-clamp-1 block text-[12px] leading-5 text-muted">
                      {item.excerpt}
                    </span>
                  </span>
                  <span
                    className="hidden font-mono text-[10px] text-muted transition-colors duration-150 group-hover:text-brand sm:block"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </a>
              ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href="https://cert.tistory.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            블로그 전체 보기 <span aria-hidden="true">→</span>
          </a>
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
            cert.tistory.com
          </span>
        </div>
      </div>
    </section>
  );
}
