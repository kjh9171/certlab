/**
 * 라이트/다크 테마 관리.
 * - 저장된 사용자 선택(localStorage)이 있으면 그것을 우선합니다.
 * - 없으면 OS의 prefers-color-scheme을 따릅니다.
 * - index.html의 /theme-init.js가 첫 페인트 전에 저장값을 적용해 깜빡임을 막습니다.
 *
 * 여러 컴포넌트(헤더 토글, 문의 폼의 Turnstile 위젯 등)가 같은 상태를 공유하도록
 * useSyncExternalStore 기반의 작은 스토어로 구현합니다.
 */

import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'certlab-theme';

const THEME_COLOR: Record<Theme, string> = {
  light: '#fafafa',
  dark: '#0a0d12',
};

let currentTheme: Theme | null = null;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getEffectiveTheme(): Theme {
  return currentTheme ?? getStoredTheme() ?? getSystemTheme();
}

export function applyTheme(theme: Theme, persist: boolean): void {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // 사생활 보호 모드 등 저장소 접근이 막힌 경우 현재 세션에만 적용합니다.
    }
  }

  document.getElementById('theme-color')?.setAttribute('content', THEME_COLOR[theme]);
  emit();
}

/** 현재 적용 중인 테마를 구독합니다. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribeTheme, getEffectiveTheme, () => 'light');
}
