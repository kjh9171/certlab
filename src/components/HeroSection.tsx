interface HeroSectionProps {
  domainBar: string[];
  onOpenContact: () => void;
}

export function HeroSection({ domainBar, onOpenContact }: HeroSectionProps) {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[72px]">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-[72px] h-px bg-line"
        aria-hidden="true"
      />

      <div className="shell relative flex flex-1 flex-col justify-center py-20 md:py-28">
        <p className="mono-label">SUBSCRIPTION-BASED SECURITY GOVERNANCE</p>

        <h1 className="display-type mt-7 max-w-[1180px]">
          <span className="block text-muted">연봉 8,000만 원 보안 팀장 대신,</span>
          <span className="mt-1 block">월 120만 원으로 끝내는 기업 보안 거버넌스</span>
        </h1>

        <p className="body-copy mt-8 max-w-[560px]">
          보안관제·침해분석 및 CISO 실무 전문가가 대기업 보안실사 대응, 개인정보보호법
          컴플라이언스, 월간 취약점 진단을 원스톱 대행합니다.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onOpenContact} className="btn-solid">
            무료 간이 보안 진단 신청
            <span aria-hidden="true">→</span>
          </button>
          <a href="#pricing" className="btn-outline">
            월 구독 패키지 보기
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
            무료 간이 진단 · 24시간 내 회신
          </span>
          <span>VAT 별도</span>
          <span>NDA 체결 후 진행</span>
        </div>
      </div>

      <div className="relative border-t border-line">
        <div className="shell grid grid-cols-2 md:grid-cols-4">
          {domainBar.map((domain, index) => (
            <div
              key={domain}
              className={`flex items-baseline gap-3 py-5 ${
                index > 0 ? 'md:border-l md:border-line md:pl-5' : ''
              } ${index % 2 === 1 ? 'border-l border-line pl-4 md:pl-5' : ''} ${
                index > 1 ? 'border-t border-line md:border-t-0' : ''
              }`}
            >
              <span className="mono-index shrink-0 text-[10px]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="font-mono text-[9px] leading-4 tracking-[0.1em] text-muted md:text-[10px]">
                {domain}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
