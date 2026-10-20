// Cloudflare Worker entry point.
//
// 이 사이트는 Cloudflare Pages가 아니라 **Workers + Static Assets** 로
// 배포됩니다(Workers Builds). Pages Functions 방식의 `functions/` 디렉터리는
// 이 배포 방식에서 실행되지 않기 때문에, `/api/inquiry` 요청은 assets
// 서비스가 처리하면서 405(또는 SPA index.html)를 반환했고 문의가 텔레그램으로
// 전달되지 않았습니다.
//
// 이 Worker가 `/api/inquiry` 를 직접 처리하고, 나머지 경로는 정적 assets
// (dist/)로 넘깁니다.

import { handleInquiry } from './inquiry.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/inquiry') {
      if (request.method !== 'POST') {
        return new Response(JSON.stringify({ error: 'method_not_allowed' }), {
          status: 405,
          headers: {
            'Content-Type': 'application/json',
            Allow: 'POST',
          },
        });
      }

      return handleInquiry(request, env);
    }

    // 정적 파일(SPA) 서빙
    return env.ASSETS.fetch(request);
  },
};
