import { vcisoContent } from '../data/vcisoContent';

interface CorePillarsSectionProps {
  onOpenContact: () => void;
}

const COMMON_DELIVERABLES = [
  '월간 보안 리포트',
  '취약점 조치 가이드',
  '보안점검 확인서',
  '정보자산관리대장',
  '침해대응 플레이북',
];

export function CorePillarsSection({ onOpenContact }: CorePillarsSectionProps) {
  const { serviceFeatures } = vcisoContent;

  return (
    <section id="pillars" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mono-label">// 02 — CORE PILLARS</p>
            <h2 className="section-title mt-5">4대 핵심 보안관리 영역</h2>
            <p className="body-copy mt-5 max-w-[560px] text-[15px]">
              컴플라이언스, 자산·권한, 기술적 취약점, 로그 포렌식을 하나의 월간
              운영 체계로 묶습니다. 각 영역은 문서가 아니라 제출 가능한 산출물로
              끝납니다.
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="mono-label">5대 제공 산출물</p>
            <ul className="mt-4 space-y-2">
              {COMMON_DELIVERABLES.map((item, index) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 border-t border-line pt-2 text-[11px] text-muted"
                >
                  <span className="mono-index text-[10px]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-line">
          {serviceFeatures.map((feature) => (
            <article
              key={feature.index}
              className="pillar-row group grid gap-5 border-b border-line py-8 md:grid-cols-12 md:items-start md:gap-6"
            >
              <div className="flex items-baseline gap-3 md:col-span-2 md:block">
                <span className="font-mono text-2xl leading-none text-dim transition-colors duration-300 group-hover:text-fg">
                  {feature.index}
                </span>
                <span className="mono-label mt-0 text-[9px] md:mt-3 md:block">
                  {feature.tag}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="text-[17px] font-semibold leading-7 tracking-[-0.01em]">
                  {feature.title}
                </h3>
                <ul className="mt-4 space-y-1.5">
                  {feature.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex gap-2 text-[11px] leading-5 text-dim"
                    >
                      <span className="text-accent" aria-hidden="true">
                        +
                      </span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-[13px] leading-6 text-muted md:col-span-5">
                {feature.description}
              </p>

              <div className="md:col-span-1 md:flex md:justify-end">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="link-arrow"
                  aria-label={`${feature.title} 진단 문의`}
                >
                  진단 문의 <span className="arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
