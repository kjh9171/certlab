import { heroMeta, heroScope } from '../../data/siteContent';

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="border-b border-line bg-page pt-[128px] lg:pt-[156px]"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="label-en">CertLab / Security &amp; Privacy Consulting</p>

            <h1
              id="hero-title"
              className="headline mt-6 max-w-[900px] text-[clamp(2.2rem,4.6vw,3.7rem)] text-ink"
            >
              ISMS-P·ISO 27001 인증 대응부터
              <br className="hidden sm:block" /> 구독형 vCISO까지,{' '}
              <span className="text-brand">1인 전담 보안 파트너</span>
            </h1>

            <p className="body-copy mt-7 max-w-[600px]">
              인증 취득에서 끝나지 않습니다. 갭 분석·증적 가이드·상시 자문을 하나의
              체계로 묶어, 규제 대응과 실제 보안 수준을 함께 끌어올립니다.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#contact" className="btn-primary">
                인증 사전 진단 신청
              </a>
              <a href="#insights" className="text-link">
                운영 칼럼 보기 <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <aside className="lg:col-span-4" aria-label="서비스 범위 요약">
            <p className="label-en">Scope / 2026</p>
            <dl className="mt-4 border-t border-line">
              {heroScope.map((item) => (
                <div
                  key={item.code}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-3.5"
                >
                  <dt className="flex min-w-0 items-baseline gap-3">
                    <span className="font-mono text-[10px] tabular-nums text-muted">
                      {item.code}
                    </span>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-w-0 items-baseline gap-1.5 text-[13px] font-medium tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-brand"
                        aria-label={`${item.label} 플랫폼 새 탭에서 열기`}
                      >
                        <span className="truncate">{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 text-[11px] text-muted transition-colors duration-150 group-hover:text-brand"
                        >
                          →
                        </span>
                      </a>
                    ) : (
                      <span className="truncate text-[13px] font-medium tracking-[-0.01em] text-ink">
                        {item.label}
                      </span>
                    )}
                  </dt>
                  <dd className="shrink-0 font-mono text-[10px] text-muted">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line py-4 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
          {heroMeta.map((item, index) => (
            <span key={item} className="flex items-center gap-5">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
