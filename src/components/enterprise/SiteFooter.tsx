import { navItems } from '../../data/consultingContent';

interface SiteFooterProps {
  onOpenPrivacy: () => void;
}

export function SiteFooter({ onOpenPrivacy }: SiteFooterProps) {
  return (
    <footer className="bg-[#0f172a] text-slate-400">
      <div className="shell border-t border-white/10">
        <div className="grid gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="text-[18px] font-bold tracking-[-0.03em] text-white"
              aria-label="CertLab 홈"
            >
              CertLab
            </a>
            <p className="mt-4 max-w-[360px] text-[12px] leading-6">
              스타트업과 중소·중견기업을 위한 B2B 정보보호 컨설팅. 인증 대응부터
              상시 운영까지 하나의 체계로 지원합니다.
            </p>
            <p className="mt-6 text-[12px]">
              <a
                href="mailto:gimjonghwan319@gmail.com"
                className="transition-colors duration-200 hover:text-white"
              >
                gimjonghwan319@gmail.com
              </a>
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-7">
            <p className="label-en text-[10px] text-slate-500">Index</p>
            <nav
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[12px]"
              aria-label="푸터 메뉴"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="text-left transition-colors duration-200 hover:text-white"
              >
                개인정보처리방침
              </button>
            </nav>
          </div>

          <div className="lg:col-span-3">
            <p className="label-en text-[10px] text-slate-500">Contact</p>
            <div className="mt-4 space-y-2 text-[12px] leading-6">
              <p>
                <a
                  href="mailto:gimjonghwan319@gmail.com"
                  className="transition-colors duration-200 hover:text-white"
                >
                  gimjonghwan319@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="https://certlab.gimjonghwan319.workers.dev"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors duration-200 hover:text-white"
                >
                  certlab.gimjonghwan319.workers.dev
                </a>
              </p>
              <p className="text-slate-500">영업일 기준 1~2일 내 회신</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CertLab. All rights reserved.</p>
          <p>CertLab · B2B Security Consulting · 대한민국</p>
        </div>
      </div>
    </footer>
  );
}
