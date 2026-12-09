import { ArrowRight } from 'lucide-react';
import { serviceGroups } from '../../data/consultingContent';
import { SectionIntro } from './SectionIntro';

interface ServiceMatrixProps {
  onOpenContact: (message: string) => void;
}

export function ServiceMatrix({ onOpenContact }: ServiceMatrixProps) {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="border-b border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="shell">
        <SectionIntro
          eyebrow="Service Portfolio"
          titleId="portfolio-title"
          title="필요한 범위만, 정확하게 설계하는 서비스 매트릭스"
          description="인증 대응과 기술 검증, 상시 자문, 개인정보 대응을 하나의 계약 체계 안에서 조합합니다."
        />

        <div className="mt-12 border-t border-slate-200 lg:mt-16">
          {serviceGroups.map((group) => (
            <div
              key={group.id}
              className="grid gap-8 border-b border-slate-200 py-10 lg:grid-cols-[3fr_7fr] lg:gap-12 lg:py-12"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-brand">
                  {group.code}
                </p>
                <h3 className="mt-3 text-[20px] font-bold tracking-[-0.02em] text-slate-900">
                  {group.title}
                </h3>
                <p className="mt-3 max-w-[280px] text-[13px] leading-6 text-slate-500">
                  {group.summary}
                </p>
              </div>

              <div className="flex flex-col">
                <ul className="grid gap-x-10 sm:grid-cols-2">
                  {group.services.map((service, index) => (
                    <li
                      key={service}
                      className="flex items-baseline gap-3 border-b border-slate-100 py-3.5 text-[14px] leading-6 text-slate-700"
                    >
                      <span className="font-mono text-[10px] tabular-nums text-slate-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onOpenContact(group.inquiryMessage)}
                    className="text-link"
                  >
                    상세 범위 보기
                    <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
