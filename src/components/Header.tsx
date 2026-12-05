import { useEffect, useState } from 'react';
import type { NavItem } from '../types/service';

interface HeaderProps {
  navItems: NavItem[];
  onOpenContact: () => void;
}

export function Header({ navItems, onOpenContact }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header
      className={`site-header fixed inset-x-0 top-0 z-40 border-b ${
        scrolled || menuOpen
          ? 'border-line bg-ink/85 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center border border-white/40 font-mono text-[11px] font-semibold">
            CL
          </span>
          <span className="flex items-baseline gap-2">
            <span className="text-[15px] font-extrabold tracking-[0.18em]">CERTLAB</span>
            <span className="font-mono text-[10px] tracking-[0.12em] text-muted">vCISO</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="주요 섹션">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-300 hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleContact}
            className="hidden min-h-10 items-center border border-line-strong px-4 text-[12px] font-semibold text-fg transition-colors duration-300 hover:border-white/50 hover:bg-white/5 hover:text-fg sm:inline-flex"
          >
            무료 간이 진단 신청
          </button>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center border border-white/10 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span className="relative block h-3 w-4" aria-hidden="true">
              <span
                className={`absolute left-0 block h-px w-4 bg-fg transition-transform duration-300 ${
                  menuOpen ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-px w-4 bg-fg transition-opacity duration-300 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-4 bg-fg transition-transform duration-300 ${
                  menuOpen ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`border-t border-line bg-ink lg:hidden ${
          menuOpen ? 'block' : 'hidden'
        }`}
      >
        <nav className="shell flex flex-col py-4" aria-label="모바일 섹션">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-line py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleContact}
            className="mt-4 flex min-h-11 items-center justify-center bg-fg px-4 text-[12px] font-bold text-ink transition-colors duration-300 hover:bg-zinc-200 hover:text-ink"
          >
            무료 간이 진단 신청
          </button>
        </nav>
      </div>
    </header>
  );
}
