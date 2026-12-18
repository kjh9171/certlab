import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  applyTheme,
  getStoredTheme,
  getSystemTheme,
  useTheme,
} from '../lib/theme';

/**
 * 수동 라이트/다크 토글.
 * 사용자가 한 번 선택하면 localStorage에 저장되고, 그 전에는 OS 설정을 실시간으로 따릅니다.
 */
export function ThemeToggle() {
  const theme = useTheme();

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (): void => {
      // 사용자가 직접 고른 테마가 없을 때만 OS 설정을 반영합니다.
      if (getStoredTheme()) return;
      applyTheme(getSystemTheme(), false);
    };

    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const toggle = (): void => {
    applyTheme(theme === 'dark' ? 'light' : 'dark', true);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-body transition-colors duration-200 hover:border-line-strong hover:text-ink"
      aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
      title={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
    >
      {theme === 'dark' ? (
        <Sun size={16} strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Moon size={16} strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  );
}
