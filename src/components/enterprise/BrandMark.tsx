interface BrandMarkProps {
  /** Tailwind 크기 클래스. 정사각형 비율을 전제로 합니다. */
  className?: string;
}

/**
 * CertLab 브랜드 마크 — 딥네이비 타일 위의 C 모노그램.
 * public/favicon.svg 및 각종 파비콘 PNG와 동일한 지오메트리(64 그리드)를 사용합니다.
 * 로고 링크 안에서 장식으로만 쓰이므로 스크린리더에서는 숨깁니다(워드마크 텍스트가 이름을 제공).
 */
export function BrandMark({ className = 'h-8 w-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="64" height="64" rx="8" fill="#0f3d5e" />
      <path
        d="M42.84 18.13 A17.6 17.6 0 1 0 42.84 45.87"
        fill="none"
        stroke="#ffffff"
        strokeWidth="7.2"
        strokeLinecap="butt"
      />
    </svg>
  );
}
