# CERT Lab 🛡️
> **Productized Security for One-Person Teams — AI가 80%를 자동화하고, CERT 출신 대표가 Sign-off합니다**

## 🚀 Overview
CERT Lab은 1인 보안 전문기업으로, 맨먼스 경쟁 대신 **상품화된 서비스(Productized Service)** 모델로 운영됩니다.
오픈소스 도구(Wazuh · CyberStrike · ARTEX-ko · AiSOC · CoPilot)와 AI가 전체 업무의 80%를 자동화하고,
대표자가 최종 검증과 리포트 보증(Sign-off) 20%만 수행합니다.

## ✨ Productized Services
- **ISMS-P 상시 기술점검 구독** — Wazuh + CyberStrike + ARTEX-ko, 월 180~300만 원 (연간 계약 기준)
- **72시간 턴어라운드 모의해킹 (PTaaS)** — CyberStrike + ARTEX-ko, 건당 250~450만 원 (1회 무료 이행점검 포함)
- **비동기 AI 보안 주치의 (경량 MSSP)** — Wazuh + CoPilot + AiSOC, 월 50~80만 원
- **폐쇄망 로컬 AI 보안 어플라이언스** — 로컬 LLM + CyberStrike + AiSOC, 구축 1,500만 원~ *(2차년도 확장, 사전 상담 접수 중)*
- **퍼플팀 워크숍 & 구축 플레이북** — 전체 스택 Docker Compose 패키징, 교육/콘텐츠 판매 *(Add-on)*

> `1`~`3`이 1차년도 주력 상품이며, 슬로건은 *"24시간 일하는 AI 보안 에이전트와 시니어 보안 전문가의 검증으로 완성하는 1/5 가격의 엔터프라이즈급 보안"* 입니다.

## 📬 문의 폼 → 텔레그램 알림

문의하기 폼의 `Send Inquiry` 버튼을 누르면 **Cloudflare Worker**가
`worker/inquiry.js`를 통해 텔레그램으로 메시지를 전달합니다.

```
src/App.jsx  ──POST /api/inquiry──▶  worker/index.js  ──▶  worker/inquiry.js  ──▶  Telegram Bot API
                                          │
                                          └── 그 외 경로 ──▶ env.ASSETS.fetch() (dist/ 정적 파일)
```

> 문의 폼의 `service`(관심 상품) 필드는 선택 사항이며, 값이 있으면 텔레그램 메시지에
> `관심 상품: ...`으로 함께 전달됩니다. 구버전 클라이언트는 `service` 없이도 정상 동작합니다.

### 구조

| 파일 | 역할 |
| --- | --- |
| `wrangler.jsonc` | Worker 배포 설정 (`main: worker/index.js`, `assets: dist/`) |
| `worker/index.js` | 진입점. `/api/inquiry` 라우팅 + 정적 assets 서빙 |
| `worker/inquiry.js` | 텔레그램 전송, 검증, rate limit |

> ⚠️ 이 사이트는 **Cloudflare Pages가 아니라 Workers + Static Assets**로 배포됩니다
> (Workers Builds). Pages Functions 방식의 `functions/` 디렉터리는 이 배포 방식에서
> 실행되지 않기 때문에, 워커 스크립트(`main`) 없이 배포하면 `POST /api/inquiry`가
> assets 서비스에 의해 **405** 로 응답되어 문의가 전달되지 않습니다.

### 왜 서버 사이드가 필요한가

봇 토큰을 React 코드(`import.meta.env.VITE_*`)에 넣으면 **Vite가 빌드 시점에
토큰을 JS 번들에 문자열로 인라인**합니다. 이후 사이트 방문자는 모두 DevTools에서
토큰을 읽어 Bot을 탈취할 수 있으므로 절대 그렇게 하면 안 됩니다.
`worker/` 디렉터리는 Cloudflare 에지에서만 실행되는 서버 코드이므로 토큰이
브라우저에 노출되지 않습니다. 저장소가 private이므로 코드에 넣어도 웹 방문자에게는
노출되지 않지만, 저장소 접근 권한이 있는 사람은 토큰을 볼 수 있습니다.

### 토큰 설정

봇 토큰과 채팅 ID는 `worker/inquiry.js` 상단에 기본값으로 들어 있으며,
코드가 그대로 동작합니다. Cloudflare 환경 변수를 설정하면 **해당 값이 우선**합니다.

**Cloudflare 대시보드에서 (권장):**
Settings → Environment variables → Add

| Key | 값 |
| --- | --- |
| `TELEGRAM_TOKEN` | BotFather에게 발급받은 봇 토큰 |
| `TELEGRAM_CHAT_ID` | 메시지를 받을 채팅(본인 DM) ID |

**또는 CLI로:**
```bash
npx wrangler secret put TELEGRAM_TOKEN --name certlab
npx wrangler secret put TELEGRAM_CHAT_ID --name certlab
```

### 로컬에서 Worker 테스트

`npm run dev`(vite)로는 `/api/inquiry`가 동작하지 않습니다. Worker를 포함한
실제 환경이 필요합니다.

```bash
cp .dev.vars.example .dev.vars   # 값 채워서 입력 (이 파일은 커밋 금지)
npm run dev:worker                # http://127.0.0.1:8789
```

> `.dev.vars`와 `.env*`는 `.gitignore`에 포함되어 있습니다.

### 배포

```bash
npm run deploy   # = vite build && wrangler deploy
```

GitHub(main 브랜치) 푸시 시 **Workers Builds**가 자동으로 빌드·배포합니다.
빌드 커맨드가 `npm run build`, 배포 커맨드가 `npx wrangler deploy`인지
대시보드에서 확인하세요. (`wrangler.jsonc`가 있으면 워커 스크립트까지 함께 배포됩니다.)

### 보호 장치

공개 엔드포인트이므로 스팸 방지를 위해 다음을 적용했습니다.
- IP 기준 **1분에 3회** 제한 (초과 시 `429` + `Retry-After`)
- 필드 길이 상한, 이메일 형식 검증, 빈 값 거부
- 사용자 입력 **HTML 이스케이프** 후 전송 (텔레그램 `parse_mode: HTML` 조작 방지)

### 토큰 유출 시 대응

토큰이 유출되었다면 BotFather에서 `/revoke` 로 즉시 무효화하고 새 토큰을 발급받으세요.

## 🛠️ Tech Stack
- **Core**: React 19, Vite 8
- **Styling**: Tailwind CSS v4 (Modern Engine)
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Inquiry**: Telegram Bot via Cloudflare Workers

## 📦 Getting Started

### Prerequisites
- Node.js (Latest LTS recommended)
- npm or yarn

### Installation
```bash
# Repository 클론
git clone https://github.com/kjh9171/certlab.git

# 프로젝트 폴더 이동
cd certlab

# 의존성 설치
npm install
```

### Development
```bash
# 로컬 개발 서버 실행
npm run dev
```

## 📬 Contact
- **Email**: [gimjonghwan319@gmail.com](mailto:gimjonghwan319@gmail.com)
- **Portfolio**: [View Internal Summary](#) (Click 'View Portfolio' in the App)

---
*© 2026 CERT Security Lab. Designed for Security Excellence.*