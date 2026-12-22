import type { InquiryType } from '../../../shared/inquiry';
import { secuPrivacyFeatures, secuPrivacyUrl } from '../../data/siteContent';

interface SecuPrivacyBannerProps {
  onSelectInquiry: (type: InquiryType) => void;
}

export function SecuPrivacyBanner({ onSelectInquiry }: SecuPrivacyBannerProps) {
  return (
    <section
      id="secuprivacy"
      aria-labelledby="secuprivacy-title"
      className="border-b border-line bg-surface py-24 lg:py-28"
    >
      <div className="shell">
        <div className="border border-line bg-panel">
          <div className="grid lg:grid-cols-12">
            <div className="p-7 lg:col-span-7 lg:p-10">
              <p className="meta">Product / In-house SaaS</p>
              <h2
                id="secuprivacy-title"
                className="headline mt-5 text-[clamp(1.6rem,2.8vw,2.2rem)] text-ink"
              >
                secuPrivacy
              </h2>
              <p className="mt-4 max-w-[560px] text-[14px] leading-7 text-body">
                단순 문서 컨설팅에 그치지 않고, 자체 개발 개인정보 관리
                SaaS(secuPrivacy)를 직접 제공합니다. 수집 항목과 처리 흐름을 한
                곳에서 관리하고, 먼저 조치해야 할 리스크를 화면에서 확인합니다.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  type="button"
                  onClick={() => onSelectInquiry('secuprivacy')}
                  className="btn-primary"
                >
                  데모 신청
                </button>
                <a
                  href={secuPrivacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  secuPrivacy 바로가기 <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="border-t border-line p-7 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-10">
              <p className="meta">Console / Modules</p>
              <ol className="mt-4 border-t border-line">
                {secuPrivacyFeatures.map((feature, index) => (
                  <li
                    key={feature.title}
                    className="flex gap-4 border-b border-line py-4"
                  >
                    <span className="font-mono text-[10px] tabular-nums text-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-[13px] font-medium text-ink">
                        {feature.title}
                      </p>
                      <p className="mt-1 text-[12px] leading-5 text-muted">
                        {feature.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                Status / Private beta
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
