const PRINCIPLES = [
  {
    index: '01',
    title: '완전 격리',
    body: '고객사 데이터는 테넌트 단위로 논리·물리적으로 분리된 환경에서 처리합니다.',
  },
  {
    index: '02',
    title: 'NDA 체결',
    body: '모든 진단과 실사 대응은 상호 비밀유지계약 체결 후에만 착수합니다.',
  },
  {
    index: '03',
    title: '계약 종료 시 파기',
    body: '보유 기간이 끝나거나 계약이 종료되면 산출물과 원본 데이터를 파기합니다.',
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="shell">
        <div className="grid gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-white/40 font-mono text-[11px] font-semibold">
                CL
              </span>
              <span className="flex items-baseline gap-2">
                <span className="text-[16px] font-extrabold tracking-[0.18em]">CERTLAB</span>
                <span className="font-mono text-[10px] tracking-[0.12em] text-muted">
                  vCISO
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-[360px] text-[12px] leading-6 text-dim">
              중소기업과 스타트업을 위한 구독형 vCISO 서비스. 보안 거버넌스,
              취약점 진단, 로그 포렌식을 월간 운영 체계로 제공합니다.
            </p>
            <div className="mt-6 space-y-1.5 font-mono text-[10px] tracking-[0.08em] text-muted">
              <p>
                <a href="mailto:gimjonghwan319@gmail.com" className="hover:text-fg">
                  gimjonghwan319@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="https://certlab.gimjonghwan319.workers.dev"
                  className="hover:text-fg"
                >
                  certlab.gimjonghwan319.workers.dev
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="mono-label text-[9px]">DATA PRINCIPLES</p>
            <dl className="mt-4">
              {PRINCIPLES.map((principle) => (
                <div
                  key={principle.index}
                  className="grid gap-1 border-t border-line py-3 sm:grid-cols-[32px_90px_1fr] sm:gap-3"
                >
                  <dt className="mono-index text-[10px]">{principle.index}</dt>
                  <dt className="text-[12px] font-semibold text-fg">{principle.title}</dt>
                  <dd className="text-[11px] leading-5 text-dim">{principle.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-2">
            <p className="mono-label text-[9px]">INDEX</p>
            <nav className="mt-4 flex flex-col gap-2 text-[11px] text-muted" aria-label="푸터 섹션">
              <a href="#vciso" className="hover:text-fg">vCISO</a>
              <a href="#workspaces" className="hover:text-fg">Workspaces</a>
              <a href="#governance" className="hover:text-fg">Governance</a>
              <a href="#workflow" className="hover:text-fg">Workflow</a>
              <a href="#pricing" className="hover:text-fg">Pricing</a>
              <a href="#contact" className="hover:text-fg">Contact</a>
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 text-[10px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CertLab. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.1em]">
            Operated by CertLab · 1-Person Security Company
          </p>
        </div>
      </div>
    </footer>
  );
}
