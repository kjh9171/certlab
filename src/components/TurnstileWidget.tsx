import { useEffect, useRef } from 'react';
import { loadTurnstile } from '../lib/turnstile';
import type { Theme } from '../lib/theme';

interface TurnstileWidgetProps {
  siteKey: string;
  theme: Theme;
  /** 값이 증가할 때마다 위젯을 초기화합니다. (토큰은 1회용) */
  resetSignal: number;
  onToken: (token: string) => void;
}

/**
 * Cloudflare Turnstile 위젯 (explicit render).
 * VITE_TURNSTILE_SITE_KEY가 설정된 경우에만 부모가 이 컴포넌트를 렌더링합니다.
 */
export function TurnstileWidget({ siteKey, theme, resetSignal, onToken }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onTokenRef = useRef(onToken);

  useEffect(() => {
    onTokenRef.current = onToken;
  }, [onToken]);

  useEffect(() => {
    let cancelled = false;

    loadTurnstile()
      .then((api) => {
        if (cancelled || !containerRef.current || widgetIdRef.current) return;

        widgetIdRef.current = api.render(containerRef.current, {
          sitekey: siteKey,
          theme,
          language: 'ko',
          callback: (token) => onTokenRef.current(token),
          'expired-callback': () => onTokenRef.current(''),
          'error-callback': () => onTokenRef.current(''),
        });
      })
      .catch((error: unknown) => {
        console.error('[Turnstile] 위젯을 초기화하지 못했습니다.', error);
        onTokenRef.current('');
      });

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, theme]);

  useEffect(() => {
    if (resetSignal === 0 || !widgetIdRef.current || !window.turnstile) return;
    window.turnstile.reset(widgetIdRef.current);
    onTokenRef.current('');
  }, [resetSignal]);

  return <div ref={containerRef} className="min-h-[65px]" />;
}
