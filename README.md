# CertLab vCISO

중소기업·스타트업 대상 **구독형 vCISO(가상 정보보호최고책임자) 및 보안관리 대행** B2B 랜딩 페이지입니다.
Cloudflare Workers 위에서 React + TypeScript로 렌더링되며, 상담 신청은 `/api/inquiry`로 접수됩니다.

## Stack

- **Runtime**: Cloudflare Workers (Static Assets + Worker script)
- **Frontend**: React 19, TypeScript(strict), Vite 8, Tailwind CSS v4
- **Backend**: `worker/index.ts` (보안 헤더 미들웨어 + 라우팅), `worker/inquiry.ts` (검증·알림)
- **Shared validation**: `shared/inquiry.ts` (프론트/백엔드 공통)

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
| `index.html` | SEO 메타태그, 폰트, React 진입점 |
| `src/App.tsx` | 페이지 조립 및 상담 드로어 상태 |
| `src/components/` | Header, Hero, Governance, Pillars, Workflow, Pricing, Contact, Footer |
| `src/data/vcisoContent.ts` | 모든 카피·요금제·프로세스 데이터 |
| `src/types/service.ts` | 콘텐츠 UI 타입 |
| `shared/inquiry.ts` | 상담 페이로드 타입, 이메일/길이 검증, HTML 이스케이프 |
| `worker/index.ts` | Worker 진입점, CSP/보안 헤더 주입 |
| `worker/inquiry.ts` | `POST /api/inquiry` 핸들러, 레이트 리밋, 알림 전송 |

## `POST /api/inquiry`

요청:

```json
{
  "company": "(주)알파랩",
  "name": "김철수 CTO",
  "email": "cto@alphalab.kr",
  "phone": "010-1234-5678",
  "plan": "Pro",
  "message": "대기업 납품 보안점검표 대응 문의",
  "privacyAgreed": true,
  "website": ""
}
```

정상 응답 (`200`):

```json
{
  "success": true,
  "message": "무료 간이 보안 진단 신청이 접수되었습니다. 영업일 기준 24시간 이내에 연락드리겠습니다."
}
```

방어 동작:

- `privacyAgreed !== true` → `400`
- 이메일 형식 오류·필드 길이 초과·지원하지 않는 플랜 → `400`
- 허니팟 `website` 값이 채워진 봇 요청 → 알림 없이 `200` 가짜 성공
- 동일 IP 1분 내 5회 초과 → `429` + `Retry-After`
- `<script>` 등 HTML 특수문자는 알림 전송 전 엔티티 이스케이프
- 알림 채널 미설정 또는 전송 실패 → 접수 응답은 정상 반환 (`Promise.allSettled` + `ctx.waitUntil`)

`/api/contact`는 하위 호환을 위해 같은 핸들러로 연결되어 있습니다.

### `GET /api/health`

알림 채널 설정 여부만 노출하는 진단 엔드포인트입니다. 토큰 값은 절대 반환하지 않습니다.

```json
{
  "success": true,
  "message": "ok",
  "notifications": {
    "telegram": { "configured": true, "hasToken": true, "hasChatId": true },
    "resend": { "configured": false, "hasApiKey": false, "hasRecipient": false },
    "webhook": { "configured": false }
  },
  "timestamp": "2026-12-06T00:00:00.000Z"
}
```

`DIAGNOSTIC_TOKEN`을 설정한 경우 `Authorization: Bearer <token>` 헤더가 필요합니다.

### Telegram 알림 체크리스트

1. `@BotFather`에서 봇 토큰 발급
2. 봇에게 `/start` 메시지를 한 번 전송
3. `https://api.telegram.org/bot<토큰>/getUpdates`에서 `chat.id` 확인
4. Cloudflare에 `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` 등록
5. `GET /api/health`에서 `telegram.configured === true` 확인
6. 문의 제출 후 `npx wrangler tail`로 `[Telegram Alert Error]` 로그 확인

구버전 배포의 `TELEGRAM_TOKEN` 변수도 fallback으로 인식합니다.

## Secrets (절대 코드에 하드코딩하지 않음)

```bash
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put ALERT_TO_EMAIL
npx wrangler secret put ALERT_FROM_EMAIL
npx wrangler secret put WEBHOOK_URL
# 선택: /api/health 진단 엔드포인트 보호
npx wrangler secret put DIAGNOSTIC_TOKEN
```

로컬에서는 `.dev.vars.example`을 `.dev.vars`로 복사해 사용합니다.

## Security headers

`worker/index.ts`가 모든 응답에 다음을 주입합니다.

- `Content-Security-Policy` (self + 허용된 폰트 CDN만)
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

`wrangler.jsonc`의 `assets.run_worker_first: true`로 정적 자산 요청도 Worker를 거치게 합니다.

## Deployment

`main` 브랜치 push 시 Workers Builds가 `npm run build` → `npx wrangler deploy`로 배포합니다.
대상 도메인: `certlab.gimjonghwan319.workers.dev`

## Contact

- **Email**: gimjonghwan319@gmail.com
- **Operator**: CertLab
