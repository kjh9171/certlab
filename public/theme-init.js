// 첫 페인트 전에 저장된 테마를 적용해 라이트→다크 깜빡임(FOUC)을 막습니다.
// CSP(script-src 'self')를 유지하기 위해 인라인 대신 정적 파일로 제공합니다.
(function () {
  try {
    var stored = localStorage.getItem('certlab-theme');
    if (stored === 'light' || stored === 'dark') {
      document.documentElement.setAttribute('data-theme', stored);
    }
  } catch {
    // 저장소 접근이 막힌 환경에서는 OS 설정(prefers-color-scheme)을 그대로 사용합니다.
  }
})();
