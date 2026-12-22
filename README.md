# CertLab — B2B 정보보호 컨설팅

중소기업·스타트업 대상 **B2B 정보보호 컨설팅(인증 컨설팅 · 구독형 vCISO · 개인정보 진단)** 서비스 소개 페이지입니다.
Cloudflare Workers 위에서 React + TypeScript로 렌더링되며, 상담 신청은 `/api/inquiry`, 블로그 인사이트는 `/api/insights`, 공개 웹 보안점검은 `/api/scan`으로 처리됩니다.

## Stack

- **Runtime**: Cloudflare Workers (Static Assets + Worker script)
- **Frontend**: React 19, TypeScript(strict), Vite 8, Tailwind CSS v4
- **Backend**: `worker/index.ts` (보안 헤더 미들웨어 + 라우팅), `worker/inquiry.ts` (검증·알림), `worker/turnstile.ts` (캡차 검증), `worker/insights.ts` (RSS 프록시), `worker/scan.ts` (공개 헤더 점검), `worker/rate-limit.ts` (IP 검증·레이트 리밋)
- **Shared validation**: `shared/inquiry.ts`, `shared/insights.ts`, `shared/scan.ts` (프론트/백엔드 공통)

## 주요 화면 구성

| 섹션 | 파일 | 역할 |
| --- | --- | --- |
| Hero | `src/components/sections/Hero.tsx` | 핵심 가치 제안 + 단일 CTA(`#contact`) |
| ServicePackages | `src/components/sections/ServicePackages.tsx` | vCISO / 인증 대응 / 개인정보 진단 3종 카드 |
| SecuPrivacyBanner | `src/components/sections/SecuPrivacyBanner.tsx` | 자체 SaaS `secuPrivacy` 소개, 서비스 링크(https://secuprivacy.certlab.work/)·데모 신청 |
| InsightCards | `src/components/sections/InsightCards.tsx` | Tistory RSS 최신 칼럼 (실패 시 정적 fallback) |
| ContactForm | `src/components/sections/ContactForm.tsx` | 문의 폼, `idle → loading → success / error` 상태 처리 |

라이트/다크 테마는 `prefers-color-scheme`을 기본으로 따르고, 우측 상단 토글로 수동 전환할 수 있습니다 (`src/lib/theme.ts`, `public/theme-init.js`).

## Commands

```bash
npm install
npm run dev          # Vite 개발 서버 (API 제외)
npm run typecheck    # tsc --noEmit
npm run build        # tsc --noEmit && vite build
npm run dev:worker   # 빌드 후 wrangler dev (API 포함)
npm run deploy       # 빌드 후 wrangler deploy
```

## Structure

| Path | Role |
| --- | --- |
| `index.html` | SEO/OG 메타태그, 폰트, 테마 초기화, React 진입점 |
| `src/App.tsx` | 5개 섹션 조립, 문의 프리셋·개인정보처리방침 모달 상태 |
| `src/components/sections/` | Hero, ServicePackages, SecuPrivacyBanner, InsightCards, ContactForm |
| `src/components/enterprise/` | SiteHeader(GNB·테마 토글), SiteFooter, SectionIntro, PrivacyModal |
| `src/components/TurnstileWidget.tsx` | Turnstile 위젯 (explicit render, 리셋 지원) |
| `src/lib/theme.ts` | 라이트/다크 테마 스토어 (`useSyncExternalStore`) |
| `src/lib/turnstile.ts` | Turnstile 스크립트 1회 로더 |
| `src/data/siteContent.ts` | 네비게이션·서비스 패키지·secuPrivacy 특징 데이터 |
| `src/data/insightsFallback.ts` | RSS 실패 시 표시할 정적 칼럼 데이터 |
| `shared/inquiry.ts` | 문의 스키마, 화이트리스트 검증, HTML 이스케이프 |
| `shared/insights.ts` | 인사이트 아이템/API 응답 타입과 타입 가드 |
| `shared/scan.ts` | 스캔 요청/결과 타입, URL 정규화 |
| `worker/index.ts` | Worker 진입점, CSP/보안 헤더 주입, 라우팅 |
| `worker/inquiry.ts` | `POST /api/inquiry` 핸들러, 레이트 리밋, Turnstile, 알림 전송 |
| `worker/turnstile.ts` | Turnstile siteverify 검증 (미설정 시 경고 로그) |
| `worker/insights.ts` | Tistory RSS 파싱·캐시 (15분) |
| `worker/scan.ts` | `POST /api/scan` 공개 헤더 점검, SSRF 방어 |
| `worker/rate-limit.ts` | CF-Connecting-IP 형식 검증, 인메모리 슬라이딩 윈도우, Origin 검증 |

## `POST /api/inquiry`

요청:

```json
{
  "company": "(주)알파랩",
  "email": "ciso@alphalab.kr",
  "inquiryType": "certification",
  "message": "ISMS-P 인증 준비 단계와 개인정보 처리 흐름을 함께 점검하고 싶습니다.",
  "privacyAgreed": true,
  "turnstileToken": "<Turnstile 위젯 토큰>",
  "website": ""
}
```

- `inquiryType`: `vciso` | `certification` | `secuprivacy` | `other`
- 필수: `company`, `email`, `inquiryType`, `privacyAgreed`
- 선택: `message` (최대 2,000자)
- 수집하지 않음: 전화번호, 사업자번호 등 상담에 불필요한 개인정보

정상 응답 (`200`):

```json
{
  "success": true,
  "ok": true,
  "message": "20분 인증 사전 진단 신청이 접수되었습니다. 영업일 기준 1일 이내에 연락드리겠습니다."
}
```

방어 동작:

- 화이트리스트 검증: 알려진 필드만 읽고, 회사명/이메일/문의 유형/동의 여부를 strict하게 확인 → `400`
- 이메일 형식 오류·필드 길이 초과·지원하지 않는 문의 유형 → `400`
- Turnstile 검증 실패 또는 토큰 누락(시크릿 설정 시) → `400`
- `TURNSTILE_SECRET_KEY` 미설정 → 검증 생략 + 경고 로그 (`[Turnstile] ...`)
- `Content-Type`이 `application/json`이 아님 → `415`
- 본문 16KB 초과 → `413`
- 교차 출처 `Origin` 헤더 → `403`
- 허니팟 `website` 값이 채워진 봇 요청 → 알림 없이 `200` 가짜 성공
- 동일 IP 1분 내 5회 초과 → `429` + `Retry-After`
- `<script>` 등 HTML 특수문자는 알림 전송 전 엔티티 이스케이프
- 알림 채널 미설정 또는 전송 실패 → 접수 응답은 정상 반환 (`Promise.allSettled` + `ctx.waitUntil`)

`/api/contact`는 하위 호환을 위해 같은 핸들러로 연결되어 있습니다.

## `GET /api/insights`

`https://cert.tistory.com/rss`를 서버에서 가져와 최신 4개 이내의 칼럼을 JSON으로 반환합니다.

- RSS 링크는 `https://cert.tistory.com` 도메인만 허용 (주입 차단)
- HTML 태그·엔티티 정리 후 160자 요약
- Cache API로 15분 캐시
- RSS 실패 시 `502` → 프론트엔드는 `FALLBACK_INSIGHTS`를 렌더링

## `POST /api/scan` (alias: `/scan`)

공개 인터넷에서 접근 가능한 URL의 응답 헤더를 점검합니다.

요청:

```json
{ "url": "https://example.com" }
```

응답 (`200`):

```json
{
  "success": true,
  "ok": true,
  "message": "공개 노출면 점검이 완료되었습니다.",
  "result": {
    "target": "https://example.com/",
    "finalStatus": 200,
    "score": 86,
    "grade": "B",
    "findings": [
      {
        "id": "hsts",
        "title": "HSTS 적용",
        "severity": "info",
        "status": "pass",
        "detail": "max-age=31536000로 HTTPS를 강제하고 있습니다."
      }
    ],
    "checkedAt": "2026-12-08T00:00:00.000Z"
  }
}
```

방어 동작:

- `localhost`, 사설/예약 IP, `.local`/`.internal`, IPv6 리터럴 → `400` (SSRF 방어)
- 리다이렉트 자동 추적 금지 (`redirect: 'manual'`)
- 8초 타임아웃, 응답 헤더 32KB 제한
- 동일 IP 1분 내 5회 초과 → `429` + `Retry-After`
- `CF-Connecting-IP` 형식이 IPv4/IPv6가 아니면 공용 버킷으로 묶어 헤더 스푸핑 우회 차단

## `GET /api/health`

알림 채널·Turnstile 설정 여부만 노출하는 진단 엔드포인트입니다. 토큰 값은 절대 반환하지 않습니다.

```json
{
  "success": true,
  "message": "ok",
  "notifications": {
    "telegram": { "configured": true, "hasToken": true, "hasChatId": true },
    "resend": { "configured": false, "hasApiKey": false, "hasRecipient": false },
    "webhook": { "configured": false },
    "turnstile": { "configured": true }
  },
  "timestamp": "2026-12-06T00:00:00.000Z"
}
```

`DIAGNOSTIC_TOKEN`을 설정한 경우 `Authorization: Bearer <token>` 헤더가 필요합니다.

## Secrets & 환경 변수

절대 코드에 하드코딩하지 않습니다.

```bash
# 알림 채널 (설정된 것만 동작)
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put ALERT_TO_EMAIL
npx wrangler secret put ALERT_FROM_EMAIL
npx wrangler secret put WEBHOOK_URL

# 문의 폼 캡차 (운영 필수)
npx wrangler secret put TURNSTILE_SECRET_KEY

# 선택: /api/health 진단 엔드포인트 보호
npx wrangler secret put DIAGNOSTIC_TOKEN
```

프론트엔드 위젯 키는 **빌드 타임** 변수입니다.

```bash
# .env.local (커밋 금지)
VITE_TURNSTILE_SITE_KEY=<Turnstile site key>
```

Workers Builds에서는 대시보드의 빌드 환경변수에 `VITE_TURNSTILE_SITE_KEY`를 등록합니다.
로컬 Worker 개발은 `.dev.vars.example`을 `.dev.vars`로 복사해 사용합니다.

### Telegram 알림 체크리스트

1. `@BotFather`에서 봇 토큰 발급
2. 봇에게 `/start` 메시지를 한 번 전송
3. `https://api.telegram.org/bot<토큰>/getUpdates`에서 `chat.id` 확인
4. Cloudflare에 `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` 등록
5. `GET /api/health`에서 `telegram.configured === true` 확인
6. 문의 제출 후 `npx wrangler tail`로 `[Telegram Alert Error]` 로그 확인

### `WEBHOOK_URL` 설정 (Slack / Discord)

1. **Slack**: 채널 → Integrations → Incoming Webhooks → `https://hooks.slack.com/services/...` 복사
2. **Discord**: 채널 설정 → Integrations → Webhooks → `https://discord.com/api/webhooks/...` 복사
3. 운영 환경에 등록: `npx wrangler secret put WEBHOOK_URL`
4. `GET /api/health`의 `notifications.webhook.configured`가 `true`인지 확인

`WEBHOOK_URL`이 없어도 문의 접수는 정상 동작합니다. Slack에는 `{ "text": ... }`, Discord에는 `{ "content": ... }`, 그 외 수신 서버에는 구조화된 JSON을 `ctx.waitUntil`로 비동기 전송합니다.

## Security headers

`worker/index.ts`가 모든 응답에 다음을 주입합니다.

- `Content-Security-Policy`: `default-src 'self'`, `script-src 'self' https://challenges.cloudflare.com`, `frame-src https://challenges.cloudflare.com`, `style-src 'self' https://cdn.jsdelivr.net`, `connect-src 'self' https://challenges.cloudflare.com` (인라인 스크립트 미허용)
- `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Resource-Policy: same-origin`
- `X-Permitted-Cross-Domain-Policies: none`

`wrangler.jsonc`의 `assets.run_worker_first: true`로 정적 자산 요청도 Worker를 거치게 합니다.

## Deployment

`main` 브랜치 push 시 Workers Builds가 `npm run build` → `npx wrangler deploy`로 배포합니다.
대상 도메인: `certlab.gimjonghwan319.workers.dev`

## Contact

- **Email**: [이메일 문의](mailto:gimjonghwan319@gmail.com)
- **Blog**: https://cert.tistory.com/
- **Operator**: CertLab
