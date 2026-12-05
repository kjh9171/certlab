import { vcisoContent } from '../data/vcisoContent';
import type { InquiryPlan } from '../../shared/inquiry';

interface PricingSectionProps {
  onSelectPlan: (plan: InquiryPlan) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const { pricingTiers, addOns } = vcisoContent;

  return (
    <section id="pricing" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">// 04 — PRICING</p>
            <h2 className="section-title mt-5">월 구독 패키지</h2>
          </div>
          <p className="mono-label text-dim">ALL PRICES EXCLUDE VAT</p>
        </div>

        <p className="body-copy mt-5 max-w-[620px] text-[15px]">
          규모에 맞는 패키지를 선택하면, 첫 달부터 자산 대장과 월간 리포트가 함께
          나옵니다. 모든 패키지는 NDA 체결 후 시작합니다.
        </p>

        <div className="mt-12 border-y border-line lg:grid lg:grid-cols-3">
          {pricingTiers.map((tier, index) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => onSelectPlan(tier.id)}
              className={`price-column group relative flex flex-col border-b border-line p-6 text-left text-fg last:border-b-0 md:p-8 lg:border-b-0 ${
                index > 0 ? 'lg:border-l lg:border-line' : ''
              } ${tier.recommended ? 'bg-[#0d0d10]' : ''}`}
            >
              {tier.recommended ? (
                <span
                  className="absolute inset-x-0 top-0 h-px bg-accent"
                  aria-hidden="true"
                />
              ) : null}

              <div className="flex items-center justify-between gap-3">
                <span className="mono-label text-fg">{tier.name}</span>
                {tier.recommended ? (
                  <span className="border border-accent/40 bg-accent/5 px-2 py-0.5 font-mono text-[9px] tracking-[0.1em] text-accent">
                    [RECOMMENDED]
                  </span>
                ) : (
                  <span className="mono-index text-[10px]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                )}
              </div>

              <div className="mt-8 flex items-baseline gap-1.5">
                <span className="text-[32px] font-bold leading-none tracking-[-0.04em] md:text-[38px]">
                  월 {tier.price}만
                </span>
                <span className="text-[12px] text-dim">원</span>
              </div>
              <p className="mono-label mt-2 text-[9px] text-dim">VAT 별도</p>

              <p className="mt-6 text-[14px] font-semibold text-fg">{tier.target}</p>
              <p className="mt-1 text-[12px] leading-5 text-dim">{tier.summary}</p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-5">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2 text-[12px] leading-5 text-muted"
                  >
                    <span className="text-dim" aria-hidden="true">
                      +
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <span className="link-arrow mt-8">
                이 패키지로 상담 <span className="arrow" aria-hidden="true">→</span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 border border-line">
          <div className="border-b border-line px-5 py-3">
            <span className="mono-label text-[9px]">SINGLE ENGAGEMENT ADD-ON</span>
          </div>
          <div className="grid md:grid-cols-2">
            {addOns.map((addOn, index) => (
              <button
                key={addOn.title}
                type="button"
                onClick={() => onSelectPlan('단건 실사/분석')}
                className={`group flex flex-col gap-1 px-5 py-5 text-left text-fg transition-colors duration-300 hover:bg-panel hover:text-fg ${
                  index > 0 ? 'border-t border-line md:border-l md:border-t-0' : ''
                }`}
              >
                <span className="flex items-baseline justify-between gap-4">
                  <span className="text-[13px] font-semibold">{addOn.title}</span>
                  <span className="font-mono text-[11px] text-accent">{addOn.price}</span>
                </span>
                <span className="text-[11px] leading-5 text-dim">{addOn.description}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
