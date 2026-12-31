import {
  navItems,
  secCheckOneUrl,
  secuDecodeUrl,
  secuPrivacyUrl,
  threatGraphUrl,
  vcisoPlatformUrl,
} from '../../data/siteContent';
import { BrandMark } from './BrandMark';

interface SiteFooterProps {
  onOpenPrivacy: () => void;
}

export function SiteFooter({ onOpenPrivacy }: SiteFooterProps) {
  return (
    <footer className="border-t border-line bg-page">
      <div className="shell">
        <div className="grid gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="flex items-center gap-2.5"
              aria-label="CertLab 홈"
            >
              <BrandMark className="h-7 w-7 shrink-0" />
              <span className="text-[15px] font-bold uppercase leading-none tracking-[0.18em] text-ink">
                CertLab
              </span>
            </a>
            <p className="mt-4 max-w-[360px] text-[12px] leading-6 text-muted">
              스타트업과 중소·중견기업을 위한 B2B 정보보호 컨설팅. 인증 대응부터
              상시 운영, 개인정보 관리·보안위협 대응 SaaS와 분석·점검 툴까지 하나의 체계로 지원합니다.
            </p>
            <p className="mt-6 font-mono text-[11px]">
              <a
                href="mailto:gimjonghwan319@gmail.com"
                className="text-muted transition-colors duration-150 hover:text-ink"
              >
                이메일 문의
              </a>
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-7">
            <p className="meta">Index</p>
            <nav
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[12px] text-body"
              aria-label="푸터 메뉴"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition-colors duration-150 hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={secuPrivacyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-ink"
              >
                secuPrivacy 서비스
              </a>
              <a
                href={threatGraphUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-ink"
              >
                ThreatGraph SecOps 서비스
              </a>
              <a
                href={secuDecodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-ink"
              >
                SecuDecode 페이로드 분석 툴
              </a>
              <a
                href={secCheckOneUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-ink"
              >
                SecCheck One 웹사이트 보안점검
              </a>
              <a
                href={vcisoPlatformUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-ink"
              >
                vCISO 인증 관리 플랫폼
              </a>
              <a
                href="https://cert.tistory.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-ink"
              >
                보안 블로그
              </a>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="text-left transition-colors duration-150 hover:text-ink"
              >
                개인정보처리방침
              </button>
            </nav>
          </div>

          <div className="lg:col-span-2">
            <p className="meta">Contact</p>
            <div className="mt-4 space-y-2 text-[12px] leading-6 text-body">
              <p>
                <a
                  href="mailto:gimjonghwan319@gmail.com"
                  className="transition-colors duration-150 hover:text-ink"
                >
                  이메일 문의
                </a>
              </p>
              <p>
                <a
                  href="https://certlab.gimjonghwan319.workers.dev"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors duration-150 hover:text-ink"
                >
                  Website
                </a>
              </p>
              <p className="text-muted">영업일 1일 내 회신</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CertLab</p>
          <p>B2B Security Consulting / 대한민국</p>
        </div>
      </div>
    </footer>
  );
}
