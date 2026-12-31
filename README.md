# CertLab — B2B 정보보호 컨설팅 & 자체 개발 보안 프로덕트

중소·중견기업과 스타트업을 위한 **ISMS-P·ISO/IEC 27001 인증 대응**, **구독형 vCISO**, **AI·Zero-Trust 개인정보 진단**을 제공하는 1인 전담 보안 파트너 CertLab의 공식 홈페이지입니다.

컨설팅 서비스 소개와 함께 자체 개발한 보안 프로덕트 5종을 한 사이트에서 연결하고, 상담·데모 신청을 Worker API로 수집해 Telegram·이메일·웹훅으로 알립니다.

- **홈페이지**: https://certlab.gimjonghwan319.workers.dev/
- **운영 블로그**: https://cert.tistory.com/
- **문의 이메일**: gimjonghwan319@gmail.com

> `package.json`은 `"private": true`이며 별도 LICENSE 파일이 없습니다. 소스 저작권은 CertLab에 있습니다.

---

## 1. 연결된 서비스와 프로덕트

### 컨설팅 서비스(3종)

| 코드 | 서비스 | 내용 | 문의 유형 |
| --- | --- | --- | --- |
| 01 | **구독형 vCISO** | 전담 보안 조직 없이 경영진 의사결정을 지원하는 월정액 자문(최소 3개월) | `vciso` |
| 02 | **ISMS-P · ISO 27001 인증 대응** | 갭 분석부터 증적 준비, 심사 대응까지 8~16주 | `certification` |
| 03 | **AI · Zero-Trust 개인정보 진단** | AI·SaaS 도입 환경의 처리 흐름과 접근 권한 실측 | `secuprivacy` |

### 자체 개발 프로덕트(5종)

| 코드 | 프로덕트 | 분류 | 바로가기 | 문의 유형 |
| --- | --- | --- | --- | --- |
| 01 | **secuPrivacy** | 개인정보 관리 SaaS | https://secuprivacy.certlab.work/ | `secuprivacy` |
| 02 | **ThreatGraph SecOps** | 보안위협 대응 · 킬체인 관제 SaaS | https://soc.certlab.work/ | `threatgraph` |
| 03 | **SecuDecode SOC Workstation** | 페이로드 디코딩 · 위협 시그니처 · IoC 분석 | https://cert-soc-payload-decoder-threat-ana.vercel.app/ | `secudecode` |
| 04 | **SecCheck One** | 원페이지 웹사이트 공개 보안점검 도구 | https://cert-sec-check-one.vercel.app/ | `seccheck` |
| 05 | **CertLab vCISO** | ISMS-P·ISO 27001 통합 인증 관리 플랫폼 | https://vciso.certlab.work/ | `vciso` |

05번 **CertLab vCISO**는 구독형 vCISO 고객에게 제공되는 전용 콘솔로, 16주 표준 WBS·동적 간트, ISMS-P 101개 통제항목 운영명세서(SoA), 붙임1 인증신청서 자동 생성, 제출서류 체크리스트, 보안 문서함, 테넌트 격리·RBAC·감사 로그를 포함합니다. 홈페이지 제품 그리드에서는 전체 폭 피처 카드로 렌더링됩니다.

---

## 2. 화면 구성

`src/App.tsx`가 아래 순서로 조립합니다.

| 순서 | 영역 | 컴포넌트 | 역할 |
| --- | --- | --- | --- |
| 상단 | 헤더 | `enterprise/SiteHeader` | BrandMark + 대문자 워드마크, 앵커 내비게이션, 테마 토글, 도입 문의, 모바일 메뉴 |
| 1 | 히어로 | `sections/Hero` | 핵심 카피, CTA, 7개 Scope 목록(03 vCISO는 플랫폼 외부 링크) |
| 2 | 서비스 | `sections/ServicePackages` | 서비스 3종 행 + 상담 버튼 + vCISO 플랫폼 바로가기 |
| 3 | 제품 | `sections/Products` | 프로덕트 5종 카드(05는 와이드 피처), 문의 프리셋 + 외부 바로가기 |
| 4 | 인사이트 | `sections/InsightCards` | Tistory RSS 최신 칼럼(실패 시 정적 fallback) |
| 5 | 문의 | `sections/ContactForm` | 상담·데모 신청 폼, Turnstile, 허니팟, 상태 피드백 |
| 하단 | 푸터 | `enterprise/SiteFooter` | 인덱스 링크(제품·플랫폼·블로그), 개인정보처리방침 모달 트리거 |
| 오버레이 | 개인정보 모달 | `enterprise/PrivacyModal` | 수집 항목·목적·보유 기간 안내 |

문의 유형은 서비스/제품 카드의 CTA에 따라 폼 셀렉트에 자동 프리셋됩니다(`App.tsx`의 `inquiryPreset`).

---

## 3. 기술 스택

- **프론트엔드**: React 19, TypeScript(strict), Vite 8, Tailwind CSS v4, lucide-react
- **백엔드**: Cloudflare Workers(정적 자산 + Worker 스크립트), 라우터·검증·알림을 프레임워크 없이 직접 구현
- **공용 계약**: `shared/`의 검증·타입을 프론트엔드와 Worker가 함께 사용(중복 검증 로직 없음)
- **외부 연동**: Telegram Bot API, Resend, Slack/Discord/범용 웹훅, Cloudflare Turnstile, Tistory RSS
- **배포**: GitHub `main` push → Cloudflare Workers Builds → `wrangler deploy`
- **개발 검증 환경**: Node.js v26, npm

---

## 4. 디렉터리 구조

```text
cert_certlab/
├── index.html                  # SEO/OG 메타, 파비콘 세트, Pretendard 폰트, 테마 초기화 스크립트
├── vite.config.js              # React + Tailwind v4 플러그인
├── wrangler.jsonc              # Worker(certlab)·Assets(dist)·SPA fallback·보안 호환성 설정
├── public/                     # 빌드에 그대로 복사되는 정적 자산
│   ├── favicon.svg             # BrandMark C 모노그램(벡터 원본)
│   ├── favicon.ico             # 16/32/48 멀티사이즈 ICO
│   ├── favicon-16x16.png · favicon-32x32.png
│   ├── apple-touch-icon.png     # 180×180
│   ├── icon-192.png · icon-512.png · site.webmanifest
│   ├── theme-init.js            # 첫 페인트 전 라이트/다크 테마 적용
│   ├── robots.txt · sitemap.xml · icons.svg
│   └── certlab-service-brochure.pdf
├── src/
│   ├── main.tsx · App.tsx
│   ├── styles/globals.css      # 디자인 토큰(색상·폰트)과 버튼/링크/필드 등 공통 클래스
│   ├── data/
│   │   ├── siteContent.ts      # 내비·Scope·서비스·프로덕트·외부 URL의 단일 소스
│   │   └── insightsFallback.ts # RSS 실패 시 칼럼 데이터
│   ├── components/
│   │   ├── enterprise/         # SiteHeader · SiteFooter · SectionIntro · PrivacyModal · BrandMark
│   │   ├── sections/           # Hero · ServicePackages · Products · InsightCards · ContactForm
│   │   ├── ThemeToggle.tsx
│   │   └── TurnstileWidget.tsx
│   ├── lib/theme.ts · turnstile.ts
│   └── types/turnstile.d.ts
├── shared/
│   ├── inquiry.ts              # 문의 스키마·화이트리스트 검증·HTML 이스케이프·유형 라벨
│   ├── insights.ts             # RSS 아이템 타입·가드
│   └── scan.ts                 # 보안점검 요청/결과 타입·URL 정규화
└── worker/
    ├── index.ts                # 요청 라우터 + 모든 응답에 보안 헤더/CSP 주입
    ├── inquiry.ts              # POST /api/inquiry, 알림 발송, GET /api/health
    ├── insights.ts             # Tistory RSS 프록시·정리·900초 캐시
    ├── scan.ts                 # POST /api/scan 공개 헤더 점검·SSRF 방어
    ├── turnstile.ts            # Turnstile siteverify(시크릿 없으면 생략, 설정 시 fail-closed)
    ├── rate-limit.ts           # CF-Connecting-IP 신뢰 검증·슬라이딩 윈도우·Origin 검증
    └── *.js                    # 레거시 스텁(현재 진입점은 .ts이며 빌드는 .ts를 우선 해석)
```

---

## 5. 로컬 개발

```bash
npm install

# 프런트엔드만 (http://localhost:5173, /api 연동 제외)
npm run dev

# 타입 검사 / 린트 / 프로덕션 빌드
npm run typecheck
npm run lint
npm run build

# 빌드 결과 미리보기(정적)
npm run preview

# Worker API까지 포함한 로컬 환경(.dev.vars 필요)
npm run dev:worker
```

`npm run dev:worker`는 `npm run build` 후 `wrangler dev`를 실행하며, 루트의 `.dev.vars`를 자동으로 읽습니다.

### 환경 변수 파일

| 파일 | 용도 | 커밋 |
| --- | --- | --- |
| `.env.local` | 프런트 빌드 변수 `VITE_TURNSTILE_SITE_KEY` | 금지(`.gitignore`) |
| `.dev.vars` | 로컬 Worker 시크릿(Telegram·Resend·Webhook·Turnstile) | 금지(`.gitignore`) |
| `.env.example` · `.dev.vars.example` | 키 목록과 설명 템플릿 | 커밋 |

---

## 6. Worker 시크릿 & 알림 채널

모든 시크릿은 코드에 하드코딩하지 않고 Cloudflare Worker 시크릿 또는 로컬 `.dev.vars`로 주입합니다.

| 변수 | 필수 | 설명 |
| --- | --- | --- |
| `TELEGRAM_BOT_TOKEN` | Telegram 사용 시 | BotFather 봇 토큰(구버전 별칭 `TELEGRAM_TOKEN` 지원) |
| `TELEGRAM_CHAT_ID` | Telegram 사용 시 | 알림을 받을 채팅/그룹 ID |
| `RESEND_API_KEY` | 이메일 사용 시 | Resend API 키 |
| `ALERT_TO_EMAIL` | 이메일 사용 시 | 수신 이메일 |
| `ALERT_FROM_EMAIL` | 선택 | 발신자 표시(미설정 시 `CertLab vCISO <onboarding@resend.dev>`) |
| `WEBHOOK_URL` | 웹훅 사용 시 | Slack/Discord/범용 엔드포인트 |
| `TURNSTILE_SECRET_KEY` | 캡차 사용 시 | Turnstile 서버 검증 키 |
| `DIAGNOSTIC_TOKEN` | 선택 | 설정하면 `GET /api/health`에 Bearer 인증 요구 |

### 시크릿 등록

```bash
# 프로젝트 루트에서 (wrangler 로그인 필요)
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
# 필요한 채널만 등록하면 됩니다. 등록된 시크릿은 이후 배포에도 유지됩니다.
```

Cloudflare 대시보드 → Workers & Pages → `certlab` → Settings → Variables and Secrets에서도 같은 값을 등록할 수 있습니다.

### Telegram 채팅 ID 확인 절차

1. [@BotFather](https://t.me/BotFather)에서 봇 생성 후 토큰 발급
2. 해당 봇에게 `/start` 전송(그룹이면 봇을 그룹에 추가 후 메시지 1회)
3. `https://api.telegram.org/bot<토큰>/getUpdates`의 `chat.id` 확인
4. `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`를 Worker 시크릿으로 등록
5. `GET /api/health`에서 `notifications.telegram.configured === true` 확인
6. 테스트 문의 후 미도달 시 `npx wrangler tail`에서 `[Telegram ... Error]` 로그 확인

### 알림 동작 방식

- 설정된 채널로 **모두** 발송을 시도하고(`Promise.allSettled` + `ctx.waitUntil`), 한 채널이 실패해도 문의 접수 응답은 정상 반환합니다.
- Telegram은 HTML 포맷, Slack은 `{ "text" }`, Discord는 `{ "content" }`, 그 외 웹훅에는 구조화된 JSON을 전송합니다.
- 알림 본문의 회사명·이메일·메시지·IP는 전송 전 HTML 이스케이프됩니다.

> **Turnstile은 짝으로 설정해야 합니다.** `TURNSTILE_SECRET_KEY`만 Worker에 설정하고 프런트 빌드 변수 `VITE_TURNSTILE_SITE_KEY`를 함께 설정·재배포하지 않으면, 위젯이 렌더링되지 않아 토큰 누락으로 문의가 `400` 처리될 수 있습니다. 둘 다 미설정이면 캡차 없이 동작하며(허니팟·레이트리밋·Origin 검증이 1차 방어), 서버는 경고 로그만 남깁니다.

---

## 7. HTTP API

모든 `/api` 응답에는 보안 헤더가 적용되고 JSON은 `Cache-Control: no-store`로 반환됩니다.

### `POST /api/inquiry` (별칭 `/api/contact`)

상담·데모 신청을 검증하고 알림을 발송합니다.

```json
{
  "company": "(주)알파랩",
  "email": "ciso@alphalab.kr",
  "inquiryType": "vciso",
  "message": "구독형 vCISO 도입과 ISMS-P 일정을 함께 보고 싶습니다.",
  "privacyAgreed": true,
  "turnstileToken": "<Turnstile 토큰 또는 빈 값>",
  "website": ""
}
```

- `inquiryType` 허용값: `vciso` · `certification` · `secuprivacy` · `threatgraph` · `secudecode` · `seccheck` · `other`
- 필수: `company`(≤100자), `email`(≤120자, 형식 검증), `inquiryType`, `privacyAgreed === true`
- 선택: `message`(≤2,000자). 전화번호·사업자번호 등 불필요한 개인정보는 수집하지 않습니다.
- 성공: `200 { "success": true, "ok": true, "message": "인증 사전 진단 신청이 접수되었습니다. 영업일 기준 1일 이내에 연락드리겠습니다." }`

방어:

- 화이트리스트 필드만 채택, 타입·길이·이메일 형식 엄격 검증 → 실패 시 `400`
- 본문 16KB 초과 → `413`; JSON이 아닌 Content-Type → `415`
- 허니팟 `website`에 값이 있으면 알림 없이 `200` 가짜 성공(봇 소모)
- 동일 IP 60초 내 5회 초과 → `429` + `Retry-After`(인스턴스 메모리 슬라이딩 윈도우, 최대 1,000 키)
- 브라우저 요청의 `Origin`이 현재 호스트와 다르면 `403`(Origin이 없는 서버 간 호출은 통과)
- `CF-Connecting-IP`가 IPv4/IPv6 형식이 아니면 `unknown` 버킷으로 묶어 헤더 스푸핑 우회 차단
- Turnstile 시크릿 설정 시 토큰 검증. siteverify 호출 자체가 실패하면 fail-closed로 거부

### `GET /api/insights`

`https://cert.tistory.com/rss`를 서버에서 가져와 최대 4개의 칼럼을 반환합니다.

- RSS 호스트는 `cert.tistory.com`만 허용
- HTML 태그·CDATA·엔티티 정리, 요약은 160자로 절단, 원문 최대 512KB
- Cache API로 900초(15분) 캐시, 응답에도 동일 `max-age`
- RSS 실패 시 `502` → 프런트는 `insightsFallback` 정적 칼럼을 렌더링

### `POST /api/scan` (별칭 `/scan`)

공개 웹사이트의 응답 헤더·인증서·쿠키·DNS 정책 등 공개 노출면을 점검합니다.

```json
{ "url": "https://example.com" }
```

방어:

- `localhost`, 사설/예약 IP, `.local`·`.internal`, IPv6 로컬 리터럴 → `400`(SSRF 방어)
- 리다이렉트 자동 추적 금지(`redirect: 'manual'`)
- 외부 요청 타임아웃 8초, 응답 헤더 최대 32KB
- 동일 IP 60초 내 5회로 레이트리밋

### `GET /api/health`

알림 채널·Turnstile 설정 여부를 불리언으로만 반환합니다(시크릿 값 미노출).

```json
{
  "success": true,
  "message": "ok",
  "notifications": {
    "telegram": { "configured": true, "hasToken": true, "hasChatId": true },
    "resend": { "configured": false, "hasApiKey": false, "hasRecipient": false },
    "webhook": { "configured": false },
    "turnstile": { "configured": false }
  },
  "timestamp": "2026-12-31T00:00:00.000Z"
}
```

`DIAGNOSTIC_TOKEN` 설정 시 `Authorization: Bearer <token>`이 필요합니다.

---

## 8. 보안 헤더 & CSP

`worker/index.ts`가 정적 자산을 포함한 모든 응답에 아래 헤더를 덮어씁니다.

- **CSP**: `default-src 'self'`; `script-src 'self' https://challenges.cloudflare.com`; `style-src 'self' https://cdn.jsdelivr.net`; `font-src 'self' data: https://cdn.jsdelivr.net`; `img-src 'self' data:`; `connect-src 'self' https://challenges.cloudflare.com`; `frame-src https://challenges.cloudflare.com`; `object-src 'none'`; `base-uri 'self'`; `form-action 'self'`; `frame-ancestors 'none'`; `upgrade-insecure-requests`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
- `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Resource-Policy: same-origin`
- `X-Permitted-Cross-Domain-Policies: none`

`wrangler.jsonc`의 `assets.run_worker_first: true`로 정적 요청도 Worker를 거쳐 헤더가 적용되고, `not_found_handling: "single-page-application"`으로 SPA 라우팅을 보장합니다.

---

## 9. 디자인 & 접근성

- `src/styles/globals.css`의 디자인 토큰(딥네이비 `#0f3d5e` 포인트, 라이트 `#fafafa`/다크 `#0a0d12` 배경)을 사용하는 에디토리얼·스위스 그리드 스타일
- 테마는 `prefers-color-scheme`을 기본으로 하고 `ThemeToggle`이 `data-theme`를 수동 지정하며, `public/theme-init.js`가 첫 페인트 전에 저장값을 적용
- 폰트: Pretendard(본문), JetBrains Mono(메타·코드) — jsDelivr CDN
- 시맨틱 랜드마크(`header`/`main`/`footer`), 스킵 링크, `dl` Scope 목록, `article`·`ol` 구조, `aria-labelledby`·`aria-expanded`·`aria-controls`, 포커스 아웃라인, `prefers-reduced-motion` 대응
- 파비콘은 `BrandMark`의 C 모노그램을 SVG·ICO·PNG·Apple Touch·PWA 아이콘 세트로 생성해 모든 플랫폼에 대응

---

## 10. 배포

### 자동 배포(기본)

`main` 브랜치에 push하면 Cloudflare Workers Builds가 `npm ci`(또는 `npm install`) → `npm run build` → `wrangler deploy`를 실행합니다.

- Worker 이름: `certlab`
- 진입점: `worker/index.ts`
- 정적 자산: `./dist` → `ASSETS` 바인딩
- 호환성: `nodejs_compat` 플래그 사용

### 수동 배포

```bash
npm run build
npx wrangler deploy      # 최초 1회 wrangler login 필요
```

Worker 시크릿은 배포와 별개로 한 번만 등록하면 되며, 재배포 후에도 유지됩니다. 단, `VITE_TURNSTILE_SITE_KEY`는 **빌드 타임**에 번들에 인라인되므로 Workers Builds 대시보드의 빌드 환경변수에 등록해야 합니다(Worker 시크릿 아님).

---

## 11. 운영 & 트러블슈팅

| 증상 | 확인 |
| --- | --- |
| 문의는 성공하는데 알림이 없음 | `GET /api/health`의 채널 `configured` 확인 → 미설정이면 시크릿 등록. 설정됐는데도 미도달이면 `npx wrangler tail`로 `[Telegram ...]`/`[Resend ...]`/`[Webhook ...]` 에러 확인 |
| Telegram 401/404 | 봇 토큰 오류 또는 chat_id 문제. `getUpdates`로 chat.id 재확인 |
| 문의 제출이 400 | 필수값·이메일 형식·개인정보 동의 확인. Turnstile을 켠 경우 사이트 키/시크릿 불일치나 토큰 누락 여부 확인 |
| `/api/insights`가 502 | Tistory RSS 장애. 프런트는 자동으로 정적 칼럼을 표시 |
| `/api/scan`이 400 | 사설 IP·로컬 호스트·예약 도메인 등 SSRF 차단 대상인지 확인 |
| 로컬에서 API 404 | `npm run dev`는 프런트 전용. `npm run dev:worker` 사용 |
| 테마가 깜빡임 | `theme-init.js`가 `index.html`에서 모듈보다 먼저 로드되는지 확인 |

### 관련 운영 프로젝트

- **CertLab vCISO 플랫폼**(`vciso.certlab.work`) 소스는 별도 저장소 `kjh9171/cert_ismsp`(Docker Compose: frontend·backend·PostgreSQL + Cloudflare Tunnel)에서 관리합니다.
- secuPrivacy·ThreatGraph SecOps·SecuDecode·SecCheck One도 각각 별도 저장소/배포로 운영됩니다.
