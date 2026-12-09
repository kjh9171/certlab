# CertLab — B2B 정보보호 컨설팅

중소기업·스타트업 대상 **B2B 정보보호 컨설팅(인증 컨설팅 · 기술 진단 · 구독형 vCISO · 개인정보 컴플라이언스)** 서비스 소개 페이지입니다.
Cloudflare Workers 위에서 React + TypeScript로 렌더링되며, 상담 신청은 `/api/inquiry`, 공개 웹 보안점검은 `/api/scan`으로 처리됩니다.

## Stack

- **Runtime**: Cloudflare Workers (Static Assets + Worker script)
- **Frontend**: React 19, TypeScript(strict), Vite 8, Tailwind CSS v4
- **Backend**: `worker/index.ts` (보안 헤더 미들웨어 + 라우팅), `worker/inquiry.ts` (검증·알림), `worker/scan.ts` (공개 헤더 점검), `worker/rate-limit.ts` (IP 검증·레이트 리밋)
- **Shared validation**: `shared/inquiry.ts`, `shared/scan.ts` (프론트/백엔드 공통)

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
| `src/App.tsx` | 페이지 조립, 상담 드로어·개인정보처리방침 모달 상태 |
| `src/components/enterprise/` | SiteHeader(GNB), SubHero(브레드크럼·신뢰 그리드), CoreCompetencies(2×2 역량), ServiceMatrix(30/70 포트폴리오), EngagementProcess(4단계), ActionBand·SiteFooter, PrivacyModal |
| `src/components/ContactDrawer.tsx` | 상담 신청 드로어 (`/api/inquiry` 연동, 검증·허니팟·포커스 트랩 유지) |
| `src/data/consultingContent.ts` | 네비게이션·신뢰 항목·역량·서비스 매트릭스·프로세스 데이터 |
| `shared/inquiry.ts` | 상담 페이로드 타입, 이메일/길이 검증, HTML 이스케이프 |
| `shared/scan.ts` | 스캔 요청/결과 타입, URL 정규화 |
| `worker/index.ts` | Worker 진입점, CSP/보안 헤더 주입 |
| `worker/inquiry.ts` | `POST /api/inquiry` 핸들러, 레이트 리밋, 알림 전송 |
| `worker/scan.ts` | `POST /api/scan` 공개 헤더 점검, SSRF 방어 |
| `worker/rate-limit.ts` | CF-Connecting-IP 형식 검증, 인메모리 슬라이딩 윈도우, Origin 검증 |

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
  "ok": true,
  "message": "무료 간이 보안 진단 신청이 접수되었습니다. 영업일 기준 24시간 이내에 연락드리겠습니다."
}
```

방어 동작:

- `privacyAgreed !== true` → `400`
- 이메일 형식 오류·필드 길이 초과·지원하지 않는 플랜 → `400`
- `Content-Type`이 `application/json`이 아님 → `415`
- 본문 16KB 초과 → `413`
- 교차 출처 `Origin` 헤더 → `403`
- 허니팟 `website` 값이 채워진 봇 요청 → 알림 없이 `200` 가짜 성공
- 동일 IP 1분 내 5회 초과 → `429` + `Retry-After`
- `<script>` 등 HTML 특수문자는 알림 전송 전 엔티티 이스케이프
- 알림 채널 미설정 또는 전송 실패 → 접수 응답은 정상 반환 (`Promise.allSettled` + `ctx.waitUntil`)

`/api/contact`는 하위 호환을 위해 같은 핸들러로 연결되어 있습니다.

### `POST /api/scan` (alias: `/scan`)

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

### `WEBHOOK_URL` 설정 (Slack / Discord)

1. **Slack**: 채널 → Integrations → Incoming Webhooks → `https://hooks.slack.com/services/...` 복사
2. **Discord**: 채널 설정 → Integrations → Webhooks → `https://discord.com/api/webhooks/...` 복사
3. 운영 환경에 등록:

   ```bash
   npx wrangler secret put WEBHOOK_URL
   ```

   로컬 개발은 `.dev.vars`에 `WEBHOOK_URL=...`을 넣습니다.
4. `GET /api/health`의 `notifications.webhook.configured`가 `true`인지 확인합니다.

`WEBHOOK_URL`이 없어도 문의 접수는 정상 동작합니다. Slack에는 `{ "text": ... }`, Discord에는 `{ "content": ... }`, 그 외 수신 서버에는 구조화된 JSON을 `ctx.waitUntil`로 비동기 전송합니다.

## Security headers

`worker/index.ts`가 모든 응답에 다음을 주입합니다.

- `Content-Security-Policy` (self + 허용된 폰트 CDN만, `connect-src 'self'`)
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Resource-Policy: same-origin`
- `X-Permitted-Cross-Domain-Policies: none`

`wrangler.jsonc`의 `assets.run_worker_first: true`로 정적 자산 요청도 Worker를 거치게 합니다.

## Deployment

`main` 브랜치 push 시 Workers Builds가 `npm run build` → `npx wrangler deploy`로 배포합니다.
대상 도메인: `certlab.gimjonghwan319.workers.dev`

## Contact

- **Email**: gimjonghwan319@gmail.com
- **Operator**: CertLab
