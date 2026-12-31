import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '../../data/siteContent';
import { ThemeToggle } from '../ThemeToggle';
import { BrandMark } from './BrandMark';

interface SiteHeaderProps {
  onOpenContact: () => void;
}

export function SiteHeader({ onOpenContact }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const handleContact = (): void => {
    setMenuOpen(false);
    onOpenContact();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-page">
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="CertLab 홈">
          <BrandMark className="h-[30px] w-[30px] shrink-0" />
          <span className="text-[16px] font-bold uppercase leading-none tracking-[0.18em] text-ink">
            CertLab
          </span>
          <span className="hidden h-6 w-px bg-line-strong sm:block" aria-hidden="true" />
          <span className="label-en hidden text-[10px] sm:block">
            Security Consulting
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="주요 섹션">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-body transition-colors duration-200 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={handleContact}
            className="btn-primary hidden sm:inline-flex"
          >
            도입 문의
          </button>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center border border-line text-body transition-colors duration-200 hover:border-line-strong hover:text-ink lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? (
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`border-t border-line bg-page lg:hidden ${menuOpen ? 'block' : 'hidden'}`}
      >
        <nav className="shell flex flex-col py-2" aria-label="모바일 섹션">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-line py-4 text-[14px] font-medium text-body transition-colors duration-200 hover:text-brand"
            >
              {item.label}
            </a>
          ))}
          <button type="button" onClick={handleContact} className="btn-primary my-4 w-full">
            도입 문의
          </button>
        </nav>
      </div>
    </header>
  );
}
