# CERT Security Lab 🛡️
> **Practical Security Architecture & Engineering based on Real-World CERT Experience**

![CERT Security Lab Preview](https://raw.githubusercontent.com/wonseokjung/solopreneur-ai-agents/main/agents/kodari/assets/kodari_success.png)

## 🚀 Overview
CERT Security Lab은 단순한 보안 점검을 넘어, 비즈니스의 지속 가능성을 보장하는 실전형 보안 아키텍처를 설계합니다. 정부 기관 CERT 팀에서의 사고 대응 노하우와 현대적인 엔지니어링 기술을 결합하여 '동작하는 보안'을 구현합니다.

## ✨ Key Features
- **CERT 기반 실전 컨설팅**: 이론이 아닌 실무 데이터 기반의 침해사고 대응 및 취약점 진단.
- **거버넌스 & 컴플라이언스**: ISMS-P 대응 및 ISO 27001 심사원 역량을 바탕으로 한 효율적인 인증 로드맵.
- **보안 자동화 (SaaS Development)**: 보안 운영의 휴먼 에러를 제거하는 자체 SaaS 솔루션 개발.
- **인터랙티브 포트폴리오**: 16년 경력의 핵심 정수를 한눈에 확인할 수 있는 프리미엄 UI.

## 📬 문의 폼 → 텔레그램 알림

문의하기 폼의 `Send Inquiry` 버튼을 누르면 **Cloudflare Pages Function**이
`functions/api/inquiry.js`를 통해 텔레그램으로 메시지를 전달합니다.

### 왜 서버 사이드가 필요한가

봇 토큰을 React 코드(`import.meta.env.VITE_*`)에 넣으면 **Vite가 빌드 시점에
토큰을 JS 번들에 문자열로 인라인**합니다. 이후 사이트 방문자는 모두 DevTools에서
토큰을 읽어 Bot을 탈취할 수 있으므로 절대 그렇게 하면 안 됩니다.
`functions/` 디렉터리는 Cloudflare 에지에서만 실행되는 서버 코드이므로 토큰이
브라우저에 노출되지 않습니다. 저장소가 private이므로 코드에 넣어도 웹 방문자에게는
노출되지 않지만, 저장소 접근 권한이 있는 사람은 토큰을 볼 수 있습니다.

### 토큰 설정

봇 토큰과 채팅 ID는 `functions/api/inquiry.js` 상단에 기본값으로 들어 있으며,
코드가 그대로 동작합니다. Cloudflare 환경 변수를 설정하면 **해당 값이 우선**합니다.

**Cloudflare 대시보드에서 (권장):**
Settings → Environment variables → Add

| Key | 값 |
| --- | --- |
| `TELEGRAM_TOKEN` | BotFather에게 발급받은 봇 토큰 |
| `TELEGRAM_CHAT_ID` | 메시지를 받을 채팅(본인 DM) ID |

**또는 CLI로:**
```bash
npx wrangler pages secret put TELEGRAM_TOKEN --project-name certlab
npx wrangler pages secret put TELEGRAM_CHAT_ID --project-name certlab
```

### 로컬에서 Functions 테스트

`npm run dev`(vite)로는 `/api/inquiry`가 동작하지 않습니다. Functions를 포함한
실제 환경이 필요합니다.

```bash
cp .dev.vars.example .dev.vars   # 값 채워서 입력 (이 파일은 커밋 금지)
npm run dev:functions
```

> `.dev.vars`와 `.env*`는 `.gitignore`에 포함되어 있습니다.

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
- **Inquiry**: Telegram Bot via Cloudflare Pages Functions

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
*© 2025 CERT Security Lab. Designed for Security Excellence.*