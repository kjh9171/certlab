import { ArrowRight, Download } from 'lucide-react';

interface ActionBandProps {
  onOpenContact: () => void;
}

export function ActionBand({ onOpenContact }: ActionBandProps) {
  return (
    <section aria-labelledby="cta-title" className="bg-[#0f172a]">
      <div className="shell grid gap-10 py-20 lg:grid-cols-[1fr_auto] lg:items-center lg:py-24">
        <div>
          <p className="label-en text-slate-400">Next Step</p>
          <h2
            id="cta-title"
            className="headline mt-4 max-w-[720px] text-[clamp(1.55rem,2.8vw,2.25rem)] text-white"
          >
            담당 컨설턴트가 귀사의 보안 현황을 직접 진단하고 답변해 드립니다.
          </h2>
          <p className="mt-4 text-[14px] leading-7 text-slate-400">
            도입 전 상담은 무료이며, 영업일 기준 1~2일 이내에 회신드립니다.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <button type="button" onClick={onOpenContact} className="btn-primary">
            온라인 상담 문의
            <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <a href="/certlab-service-brochure.pdf" download className="btn-outline-light">
            서비스 소개서 다운로드
            <Download size={15} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
