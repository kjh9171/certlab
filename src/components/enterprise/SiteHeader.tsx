import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '../../data/consultingContent';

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
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3" aria-label="CertLab 홈">
          <span className="text-[20px] font-bold leading-none tracking-[-0.035em] text-slate-900">
            CertLab
          </span>
          <span className="hidden h-[12px] w-px bg-slate-300 sm:block" aria-hidden="true" />
          <span className="label-en hidden text-[10px] sm:block">Security Consulting</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="주요 섹션">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-slate-600 transition-colors duration-200 hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleContact}
            className="btn-primary hidden sm:inline-flex"
          >
            도입 문의
          </button>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center border border-slate-200 text-slate-700 transition-colors duration-200 hover:border-slate-400 hover:text-slate-900 lg:hidden"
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
        className={`border-t border-slate-200 bg-white lg:hidden ${menuOpen ? 'block' : 'hidden'}`}
      >
        <nav className="shell flex flex-col py-2" aria-label="모바일 섹션">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-slate-100 py-4 text-[14px] font-medium text-slate-700 transition-colors duration-200 hover:text-brand"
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
