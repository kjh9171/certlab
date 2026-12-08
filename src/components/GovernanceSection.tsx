import { vcisoContent } from '../data/vcisoContent';

export function GovernanceSection() {
  const { manifesto, comparisonRows } = vcisoContent;

  return (
    <section id="governance" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label">// 03 — GOVERNANCE</p>
          <p className="mono-label text-dim">COST &amp; OPERATING MODEL</p>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="section-title">
              Pragmatic
              <br />
              Security
              <br />
              Spectrum
            </h2>
            <p className="mt-6 max-w-[280px] text-[13px] leading-6 text-dim">
              채용과 도구 도입 사이에서 결정을 미루는 동안에도 계약과 실사 일정은
              움직입니다. 필요한 것은 더 많은 솔루션이 아니라 운영 책임자입니다.
            </p>
          </div>

          <div className="space-y-10 lg:col-span-7 lg:col-start-6">
            {manifesto.map((block, index) => (
              <article
                key={block.title}
                className="grid gap-4 border-t border-line pt-6 sm:grid-cols-[40px_1fr]"
              >
                <span className="mono-index">0{index + 1}</span>
                <div>
                  <h3 className="text-[17px] font-semibold leading-7 tracking-[-0.01em]">
                    {block.title}
                  </h3>
                  <p className="body-copy mt-3 text-[15px]">{block.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono-label">COST COMPARISON</p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] md:text-2xl">
                정규직 채용 vs 구독형 vCISO
              </h3>
            </div>
            <p className="max-w-[360px] text-[12px] leading-5 text-dim">
              보안 팀장 1명 채용 기준 추정치입니다. 실제 비용은 조직 규모와
              진단 범위에 따라 달라집니다.
            </p>
          </div>

          <div className="mt-8 border-t border-line">
            <div className="hidden grid-cols-12 gap-6 border-b border-line py-4 md:grid">
              <span className="mono-label col-span-3">기준</span>
              <span className="mono-label col-span-4">정규직 보안 담당자</span>
              <span className="mono-label col-span-5 text-fg">구독형 vCISO</span>
            </div>

            {comparisonRows.map((row) => (
              <div
                key={row.criterion}
                className="grid gap-4 border-b border-line py-6 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <div className="mono-label md:col-span-3">{row.criterion}</div>
                <div className="text-[13px] leading-6 text-dim md:col-span-4">
                  <span className="mono-label mb-1 block text-[9px] text-dim md:hidden">
                    정규직
                  </span>
                  {row.inHouse}
                </div>
                <div className="text-[13px] leading-6 text-fg md:col-span-5">
                  <span className="mono-label mb-1 block text-[9px] text-dim md:hidden">
                    vCISO
                  </span>
                  <span>{row.subscription}</span>
                  {row.highlight ? (
                    <span className="ml-2 inline-flex border border-accent/40 bg-accent/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-accent">
                      {row.highlight}
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
