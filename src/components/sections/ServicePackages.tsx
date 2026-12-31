import type { InquiryType } from '../../../shared/inquiry';
import { servicePackages } from '../../data/siteContent';
import { SectionIntro } from '../enterprise/SectionIntro';

interface ServicePackagesProps {
  onSelectInquiry: (type: InquiryType) => void;
}

export function ServicePackages({ onSelectInquiry }: ServicePackagesProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="border-b border-line bg-page py-24 lg:py-28"
    >
      <div className="shell">
        <SectionIntro
          eyebrow="Service Packages"
          titleId="services-title"
          title="서비스는 필요한 만큼, 보안은 하나의 체계로"
          description="인증 대응과 상시 자문, 개인정보 진단을 필요한 범위만 조합합니다."
        />

        <div className="mt-12 border-t border-line lg:mt-16">
          {servicePackages.map((service) => (
            <article
              key={service.id}
              className="grid gap-x-8 gap-y-5 border-b border-line py-8 lg:grid-cols-12 lg:py-10"
            >
              <div className="lg:col-span-1">
                <span className="font-mono text-[11px] tabular-nums text-brand">
                  {service.code}
                </span>
              </div>

              <div className="lg:col-span-4">
                <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 max-w-[340px] text-[13px] leading-6 text-muted">
                  {service.tagline}
                </p>
              </div>

              <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-3 lg:col-span-5">
                <div>
                  <dt className="meta">대상 기업</dt>
                  <dd className="mt-1.5 text-[12px] leading-5 text-body">
                    {service.audience}
                  </dd>
                </div>
                <div>
                  <dt className="meta">핵심 산출물</dt>
                  <dd className="mt-1.5 text-[12px] leading-5 text-body">
                    {service.deliverables}
                  </dd>
                </div>
                <div>
                  <dt className="meta">예상 기간</dt>
                  <dd className="mt-1.5 text-[12px] leading-5 text-body">
                    {service.duration}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col items-start gap-3 lg:col-span-2 lg:items-end">
                <button
                  type="button"
                  onClick={() => onSelectInquiry(service.inquiryType)}
                  className="text-link"
                >
                  {service.ctaLabel} <span aria-hidden="true">→</span>
                </button>
                {service.url ? (
                  <a
                    href={service.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    {service.urlLabel} <span aria-hidden="true">→</span>
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
