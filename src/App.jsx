import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Terminal,
  ArrowRight,
  Youtube,
  ExternalLink,
  Mail,
  Menu,
  X,
  Lock,
  ChevronRight,
  ChevronDown,
  Globe,
  CheckCircle2,
  Zap,
  Users,
  Layers,
  Radar,
  ShieldCheck,
  Timer,
  Stethoscope,
  Server,
  GraduationCap,
  ShieldAlert,
  Wallet,
  ClipboardCheck,
  Bot,
  BadgeCheck,
  Send,
  Scale,
  FileSignature,
  Boxes,
  Rocket,
  FileCheck2,
  ListChecks
} from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [formStatus, setFormStatus] = useState('idle');
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const ERROR_MESSAGES = {
    rate_limited: '요청이 너무 많습니다. 1분 뒤 다시 시도해주세요.',
    invalid_json: '요청 형식이 올바르지 않습니다. 다시 시도해주세요.',
    missing_fields: '모든 항목을 입력해주세요.',
    invalid_email: '이메일 형식이 올바르지 않습니다.',
    telegram_failed: '텔레그램 전송에 실패했습니다. 잠시 후 다시 시도해주세요.',
    telegram_unreachable: '텔레그램 서버에 연결하지 못했습니다. 잠시 후 다시 시도해주세요.',
    not_configured: '서버 설정이 완료되지 않았습니다. 관리자에게 문의해주세요.'
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setFormError('');

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('서버 응답 형식이 올바르지 않습니다. (/api/inquiry 라우트 확인 필요)');
      }

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        throw new Error(ERROR_MESSAGES[data.error] || `Inquiry failed: ${response.status}`);
      }

      setFormStatus('success');
      setFormData({ name: '', email: '', service: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (error) {
      console.error(error);
      setFormStatus('error');
      setFormError(error.message || '문의 전송에 실패했습니다.');
    }
  };

  // ──────────────────────────────────────────────
  // CONTENT DATA
  // ──────────────────────────────────────────────

  const painPoints = [
    {
      icon: ShieldAlert,
      stat: '300인↓',
      title: '침해사고, 중소·중견기업에 집중',
      desc: '국내 사이버 침해사고의 대다수가 300인 미만 중소·중견기업에 집중되어 있습니다. 높은 인건비와 상용 솔루션(SIEM/SOAR) 라이선스 비용으로 전담 인력을 둔 기업은 극소수입니다.'
    },
    {
      icon: Wallet,
      stat: '<20%',
      title: '100인 미만 사업장 보안 예산',
      desc: '100인 미만 사업장의 정보보호 예산 편성률은 20%에도 미치지 못합니다. KISA 지원사업이 끝나면 방치되는 보안 공백을 메웁니다.'
    },
    {
      icon: ClipboardCheck,
      stat: '상시화',
      title: 'ISMS-P 상시점검·현장실증 강화',
      desc: '일회성 스냅샷 심사가 상시 자체점검 + 현장실증(CVE/CCE 점검, MITRE ATT&CK 모의침투)으로 대폭 강화되었습니다. 반짝 준비의 시대는 끝났습니다.'
    }
  ];

  const serviceLines = [
    {
      id: '01',
      icon: ShieldCheck,
      badge: '월 구독 · MRR',
      tag: 'ISMS-P COMPLIANCE RETAINER',
      title: 'ISMS-P 상시 기술점검 구독',
      desc: '인증 시즌에만 반짝 준비하던 시대는 끝났습니다. 상시 자체점검과 현장실증에 대응하는 연간 구독 리테이너입니다. Wazuh로 CVE 취약점·CCE 보안설정 증적을 자동 수집하고, 분기마다 외부 접점 자율 침투 테스트를 실행해 조치 이력 보고서를 납품하고 현장실증 심사 기술 자문을 제공합니다.',
      target: 'ISMS-P 인증 취득·유지 중견 / 스타트업',
      stack: 'Wazuh · CyberStrike · ARTEX-ko',
      outcomes: [
        'Wazuh 기반 CVE/CCE 상시 점검 · 심사 증적 자동화',
        '분기별 외부 접점 자율 침투 테스트 리포트 제공',
        '현장실증 심사 대응 기술 자문 · 미비점 사전 조치 지원',
        '심사 전 모의 점검 및 조치 이력 보고서 납품'
      ],
      price: '월 180~300만 원',
      priceNote: '연간 계약 기준 · VAT 별도',
      cta: '심사 대응 상담'
    },
    {
      id: '02',
      icon: Timer,
      badge: '건당 과금 · PTaaS',
      tag: '72H TURNAROUND PTaaS',
      title: '배포 전 72시간 모의해킹',
      desc: 'B2B 납품·투자 유치·서비스 오픈을 앞둔 스타트업을 위한 긴급 진단 패키지입니다. 기존 수동 모의해킹(수천만 원·3~4주)을 대체합니다. CyberStrike 3단계 검증 프로토콜로 오탐을 제거하고, 영업일 3일(72시간) 내 공식 결과보고서와 코드 수정 가이드를 발급합니다.',
      target: 'B2B 납품·투자 유치·서비스 오픈 예정 스타트업',
      stack: 'CyberStrike · ARTEX-ko',
      outcomes: [
        '웹/API DAST + CWE 자동 매핑, 3단계 검증으로 오탐 제거',
        'ARTEX-ko 한국어 시나리오 · 코드 레벨 수정 가이드 포함',
        '영업일 3일(72시간) 내 공식 결과보고서 발급',
        '1회 무료 이행점검(재검토) 포함'
      ],
      price: '건당 250~450만 원',
      priceNote: '영업일 3일(72h) 발급 · VAT 별도',
      cta: '진단 일정 잡기'
    },
    {
      id: '03',
      icon: Stethoscope,
      badge: '월 구독 · 경량 MSSP',
      tag: 'ASYNC AI MSSP · DAILY BRIEF',
      title: '비동기 AI 보안 주치의',
      desc: '전담 인력도, 대형 MSSP 비용도 부담스러운 100인 미만 중소기업·이커머스를 위한 비동기 AI 관제입니다. Wazuh + CoPilot + AiSOC이 24시간 경보를 감시하고, 매일 오전 시니어 전문가가 핵심 위협 요약 브리핑과 조치 가이드를 발송합니다.',
      target: '전담 인력 없는 100인 미만 중소기업·이커머스',
      stack: 'Wazuh · SOCFortress CoPilot · AiSOC',
      outcomes: [
        'Wazuh 에이전트 기반 서버·PC 24시간 로그 감시',
        '밤사이 경보는 AiSOC이 자동 트리아지 · 오탐 제거',
        '매일 오전 시니어 전문가의 핵심 위협 요약 브리핑',
        '랜섬웨어·계정탈취 등 주요 침해 징후 조기 경보'
      ],
      price: '월 50~80만 원',
      priceNote: 'VAT 별도 · 자산 수에 따라 협의',
      cta: '주치의 시작하기'
    },
    {
      id: '04',
      icon: Server,
      badge: '2차년도 확장 · 구축+유지보수',
      tag: 'ON-PREM AI APPLIANCE · AIR-GAPPED',
      title: '폐쇄망 로컬 AI 보안 어플라이언스',
      desc: '2차년도 출시 예정 — 현재 사전 상담을 받고 있습니다. 내부 데이터 유출이 우려돼 클라우드 보안 AI를 도입하지 못하는 망분리 환경을 위한 온프레미스 패키지입니다. Ollama 로컬 LLM과 CyberStrike, AiSOC을 Docker Compose 일체형으로 사내 GPU 서버에 설치해, 외부 인터넷 없이 내부망 웹 취약점 점검과 로그 분석 환경을 제공합니다.',
      target: '공공 · 금융 · 연구기관 (망분리 환경)',
      stack: '로컬 LLM(Ollama) · CyberStrike · AiSOC',
      outcomes: [
        '외부 인터넷 차단 환경 일체형 AI 진단 어플라이언스',
        'Docker Compose 기반 사내 GPU 서버 구축',
        '내부망 웹 취약점 자동 점검 · 로그 AI 분석',
        '탐지 룰·프롬프트 연간 업데이트 유지보수'
      ],
      price: '구축 1,500만 원~',
      priceNote: '구축 1,500~3,000만 + 연 유지보수',
      cta: '사전 상담 신청'
    },
    {
      id: '05',
      icon: GraduationCap,
      badge: 'Add-on · 교육/콘텐츠',
      tag: 'PURPLE TEAM WORKSHOP',
      title: '퍼플팀 워크숍 & 구축 플레이북',
      desc: '공격 도구(ARTEX-ko, CyberStrike)로 실제 공격을 가하고, 방어 도구(Wazuh, AiSOC)가 이를 탐지·분석하는 과정을 실습하는 기업 보안팀 대상 1일 실전 워크숍입니다. 오픈소스 5종을 연동하는 Docker Compose 배포 스크립트, 한국형 Wazuh 탐지 룰셋, AI 트리아지 프롬프트 템플릿을 제공합니다.',
      target: '기업 보안팀 · 개발자 · 보안 입문자',
      stack: '공격 ARTEX-ko·CyberStrike × 방어 Wazuh·AiSOC',
      outcomes: [
        '실공격 → 실탐지 퍼플팀 1일 실습 워크숍 (출강)',
        '오픈소스 5종 연동 Docker Compose 배포 스크립트',
        '한국 실정에 맞춘 Wazuh 커스텀 탐지 룰셋',
        'AI 트리아지 프롬프트 템플릿 · 온라인 플레이북'
      ],
      price: '워크숍 별도 협의',
      priceNote: '회당 출강 · 플레이북/전자책 판매',
      cta: '워크숍 일정 문의'
    }
  ];

  const comparisonRows = [
    { model: '01 ISMS-P 상시 기술점검', target: '인증 취득·유지 중견/스타트업', stack: 'Wazuh · CyberStrike · ARTEX-ko', billing: '연간 구독 (MRR)', price: '월 180~300만' },
    { model: '02 72시간 모의해킹 (PTaaS)', target: '납품·투자·오픈 앞둔 스타트업', stack: 'CyberStrike · ARTEX-ko', billing: '건당 과금', price: '건당 250~450만' },
    { model: '03 비동기 AI 보안 주치의', target: '전담 인력 없는 100인 미만 중소기업', stack: 'Wazuh · CoPilot · AiSOC', billing: '월 구독', price: '월 50~80만' },
    { model: '04 폐쇄망 로컬 AI 어플라이언스', target: '공공·금융·연구기관 (망분리)', stack: 'CyberStrike · AiSOC · 로컬 LLM', billing: '구축 + 연간 유지보수', price: '구축 1,500만~' },
    { model: '05 퍼플팀 워크숍 & 플레이북', target: '기업 보안팀 · 개발자 · 입문자', stack: '전체 스택 (Docker Compose)', billing: '교육 / 콘텐츠 판매', price: '별도 협의' }
  ];

  const pipelineSteps = [
    {
      num: '01',
      icon: FileSignature,
      title: '계약 · RoE 날인',
      desc: '점검 대상 IP/도메인, 점검 시간대, 면책 조항이 명시된 모의해킹 수행 동의서(Rules of Engagement)를 먼저 날인합니다.'
    },
    {
      num: '02',
      icon: Rocket,
      title: '자동화 배포',
      desc: 'Wazuh 에이전트와 스캔 파이프라인을 고객 환경에 설치·표준화합니다. 의사결정 1일, 착수 3일 이내 배포합니다.'
    },
    {
      num: '03',
      icon: Bot,
      title: 'AI 탐지 · 트리아지',
      desc: 'AiSOC이 밤사이 경보를 자동 분석하고 오탐을 걸러냅니다. ATT&CK 근거 요약까지 자동 생성합니다.'
    },
    {
      num: '04',
      icon: BadgeCheck,
      title: '전문가 최종 검증',
      desc: '보안전문가 대표가 Critical/High 경보만 최종 검토하고 Sign-off합니다. 사람이 보는 것은 20%뿐입니다.'
    },
    {
      num: '05',
      icon: Send,
      title: '보고서 납품',
      desc: '매일 아침 보안 브리프, 월간·분기 조치 이력 보고서를 납품합니다. 고객은 PDF/Markdown 결과물만 받습니다.'
    }
  ];

  const legalSafeguards = [
    {
      icon: FileSignature,
      title: '모의해킹 수행 동의서 (RoE)',
      desc: '계약 시 점검 대상 IP/도메인 명시, 점검 시간대 제한, 면책 조항이 포함된 Rules of Engagement를 반드시 날인받습니다. 정보통신망법 위반 리스크를 원천 차단합니다.',
      note: '동의 없는 테스트는 절대 수행하지 않습니다'
    },
    {
      icon: ListChecks,
      title: '실행단 IP 화이트리스트 강제',
      desc: '능동형 침투 테스트 도구(ARTEX-ko, CyberStrike)는 스크립트 레벨에서 계약 대상 화이트리스트 외 IP를 기술적으로 차단합니다. 실수로라도 범위를 벗어난 공격은 불가능합니다.',
      note: '범위 외 타깃 = 실행 자체가 불가'
    },
    {
      icon: Boxes,
      title: 'AGPL 분리 아키텍처',
      desc: 'ARTEX(AGPL-3.0)는 내부 백엔드 분석 엔진으로만 가동합니다. 고객에게는 가공된 PDF/Markdown 리포트와 별도 개발한 대시보드 데이터만 제공하며, 소스 공개 의무가 발생하는 구조로 운영하지 않습니다.',
      note: '엔진은 내부 전용 · 고객은 결과물만'
    },
    {
      icon: Lock,
      title: '데이터 보안 · 개인정보 마스킹',
      desc: '고객사 로그와 취약점 데이터는 고객사별 논리적/물리적 테넌트 격리 환경에 저장합니다. 민감정보(PII, API 키 등)는 마스킹 처리 후 LLM API에 전달하거나, 필요한 경우 폐쇄형 로컬 LLM으로 처리합니다.',
      note: '테넌트 격리 · PII 마스킹'
    }
  ];

  const pillars = [
    {
      icon: Zap,
      title: 'Productized Delivery',
      desc: '범위·납기·가격을 고정한 패키지 상품입니다. 제안서 핑퐁 없이 의사결정 1일, 착수 3일이면 바로 시작합니다.',
      note: '의사결정 1일 · 착수 3일'
    },
    {
      icon: Radar,
      title: '80/20 Automation',
      desc: '오픈소스 탐지·공격 도구와 AI 분석·리포팅이 전체 업무의 80%를 자동화하고, 전문가는 최종 검증과 Sign-off 20%에 집중합니다.',
      note: '80% 자동화 · 20% Sign-off'
    },
    {
      icon: BadgeCheck,
      title: 'Single Accountability',
      desc: '제안부터 납품, 사후 관리까지 대표가 직접 책임집니다. 하도급도, 주니어 위임도 없습니다. 모든 산출물에는 대표의 Sign-off가 있습니다.',
      note: '100% 대표 직접 수행'
    },
    {
      icon: Scale,
      title: 'Legal-Safe by Design',
      desc: 'RoE 동의서, IP 화이트리스트 강제, AGPL 분리 아키텍처. 보안 업체를 고를 때 가장 중요한 것은 합법적으로 일하는 방식입니다.',
      note: 'RoE · 화이트리스트 · 라이선스 분리'
    }
  ];

  const portfolioProjects = [
    { name: 'Asset Inventory Auto', desc: '고객사 자산·서비스·계정을 자동 수집·매핑하는 인벤토리 엔진. 점검 범위 누락을 원천 차단합니다.', tags: ['Asset', 'Discovery', 'Automation'] },
    { name: 'ISMS-P Evidence Collector', desc: '심사 증적을 자동 수집·정리·버전 관리하는 SaaS. 증적 준비 시간을 80% 단축합니다.', tags: ['Compliance', 'Evidence', 'SaaS'] },
    { name: 'PT Report Generator', desc: '모의해킹 결과를 CWE 매핑·코드 수정 가이드까지 자동 생성하는 리포트 엔진. 72시간 내 납품을 실현합니다.', tags: ['Red Team', 'Reporting', 'CWE'] },
    { name: 'ATT&CK Mapping Dashboard', desc: '탐지 경보를 MITRE ATT&CK 전술/기술로 자동 매핑하는 관제 대시보드. 공격 맥락을 한눈에 파악합니다.', tags: ['Detection', 'ATT&CK', 'SOC'] }
  ];

  const faqs = [
    {
      q: '1인 기업인데 24시간 관제가 가능한가요?',
      a: '실시간 전화 대응은 제공하지 않습니다. 대신 Wazuh + AiSOC 파이프라인이 24시간 경보를 감시하고 오탐을 자동 제거한 뒤, 대표가 매일 오전 Critical/High 경보만 최종 검토해 조치 가이드를 보내드립니다. “감시는 AI, 판단은 전문가”가 CERT LAB의 원칙이며, 이 비동기 구조 덕분에 월 50만원대의 합리적인 가격이 가능합니다.'
    },
    {
      q: '모의해킹과 침투 테스트는 합법인가요?',
      a: '네. 계약 전 모의해킹 수행 동의서(Rules of Engagement)에 점검 대상 IP/도메인, 점검 시간대, 면책 조항을 명시하고 반드시 날인받습니다. 모든 능동형 테스트 스크립트에는 계약 대상 화이트리스트가 강제 적용되어 범위 밖 공격은 기술적으로 불가능합니다. 동의 없는 테스트는 수행하지 않습니다.'
    },
    {
      q: 'ISMS-P 인증 통과를 보장하나요?',
      a: '통과를 “보장”하지는 않습니다. 다만 상시점검·현장실증 심사 기준(CVE/CCE 점검, MITRE ATT&CK 기반 모의침투)에 맞춘 증적과 조치 이력 보고서를 매월 제공해 심사 대응력을 극대화합니다. 인증 시즌에만 준비하던 기업보다 훨씬 높은 통과율을 만드는 것이 이 상품의 목적입니다.'
    },
    {
      q: '오픈소스 도구(ARTEX 등) 라이선스 문제는 없나요?',
      a: 'ARTEX(AGPL-3.0)는 내부 백엔드 분석 엔진으로만 가동합니다. 고객에게는 가공된 PDF/Markdown 보고서와 별도 개발한 대시보드 데이터만 제공하며, 소스코드 공개 의무가 발생하는 SaaS 형태로는 운영하지 않습니다. Wazuh 등 나머지 도구는 각 라이선스 정책에 따라 적법하게 활용합니다.'
    },
    {
      q: '계약 방식과 최소 기간이 어떻게 되나요?',
      a: '4가지 방식입니다. ① ISMS-P 구독·보안 주치의: 월 단위(최소 3~6개월) ② 72시간 모의해킹: 건당 ③ 폐쇄망 어플라이언스: 구축비 + 연간 유지보수 ④ 워크숍: 회당 출강 또는 플레이북 구매. 모든 계약에 RoE 동의서와 데이터 보호 조항이 포함됩니다.'
    },
    {
      q: '중소기업인데 어떤 상품부터 시작해야 할까요?',
      a: '전담 인력이 없는 100인 미만 기업이라면 월 50~80만원대 “비동기 AI 보안 주치의”가 첫 선택입니다. 대기업 납품·투자 유치가 급하다면 “72시간 모의해킹 보고서”, ISMS-P 인증이 목표라면 “상시 기술점검 구독”을 권장합니다. 문의 폼에 상황을 남겨주시면 24시간 내 맞춤 제안을 보내드립니다.'
    }
  ];

  const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#pipeline' },
    { label: 'FAQ', href: '#faq' }
  ];

  const serviceOptions = [
    '01 ISMS-P 상시 기술점검 구독',
    '02 72시간 모의해킹 (PTaaS)',
    '03 비동기 AI 보안 주치의',
    '04 폐쇄망 로컬 AI 어플라이언스',
    '05 퍼플팀 워크숍 & 플레이북',
    '무료 파일럿 진단 / 기타 문의'
  ];

  return (
    <div className="relative min-h-screen bg-bg text-text font-sans selection:bg-accent/30 selection:text-white overflow-x-hidden noise">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-200px] left-[-150px] w-[520px] h-[520px] rounded-full bg-accent/10 blur-[120px] animate-float-slow" />
        <div className="absolute bottom-[-180px] right-[-120px] w-[460px] h-[460px] rounded-full bg-accent-2/12 blur-[120px] animate-float-slow" style={{ animationDelay: '6s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[160px]" />
      </div>

      {/* Grid overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 grid-bg opacity-60" />

      {/* Scroll progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-[70] origin-left"
        style={{ scaleX }}
      />

      {/* Portfolio Modal */}
      <AnimatePresence>
        {showPortfolio && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setShowPortfolio(false)} />
            <motion.div
              initial={{ scale: 0.94, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="relative w-full max-w-4xl glass-strong p-8 md:p-12 max-h-[90vh] overflow-y-auto custom-scrollbar rounded-2xl"
            >
              <button
                onClick={() => setShowPortfolio(false)}
                className="absolute top-6 right-6 text-muted hover:text-text transition-colors"
                aria-label="Close"
              >
                <X size={22} />
              </button>

              <div className="space-y-12">
                <header>
                  <span className="font-mono text-[10px] tracking-widest text-accent uppercase mb-4 block">
                    // Core Expertise Summary
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-text tracking-tight">
                    보안 실전 사고대응, 그 자리에서 바로 실행합니다.
                  </h3>
                </header>

                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <h4 className="font-mono text-xs font-medium text-muted uppercase tracking-wider mb-4">Key Career Highlights</h4>
                      <ul className="space-y-3 text-sm text-muted leading-relaxed">
                        {[
                          '보안전문가 — 실전 침해 사고 대응 및 분석',
                          '보안 컨설팅 & 인프라 보안 아키텍처 설계',
                          'ISMS-P 대응 및 ISO 27001 인증 대응',
                          '보안 프로세스 자동화 및 SaaS 제품 개발 리드'
                        ].map((item) => (
                          <li key={item} className="flex gap-3">
                            <span className="w-1.5 h-1.5 bg-accent mt-2 shrink-0 rounded-full" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs font-medium text-muted uppercase tracking-wider mb-4">Technical Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {['Wazuh', 'CyberStrike', 'ARTEX-ko', 'AiSOC', 'CoPilot', 'Ollama', 'AWS', 'Docker', 'Python'].map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-accent/5 border border-accent/20 text-[10px] font-mono font-medium text-muted uppercase tracking-tighter rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div>
                      <h4 className="font-mono text-xs font-medium text-muted uppercase tracking-wider mb-4">Major Projects</h4>
                      <div className="space-y-6">
                        {portfolioProjects.map((project) => (
                          <div key={project.name} className="group">
                            <div className="text-sm font-semibold text-text mb-1 group-hover:text-accent transition-colors">
                              {project.name}
                            </div>
                            <div className="text-xs text-muted font-light mb-2">{project.desc}</div>
                            <div className="flex flex-wrap gap-1.5">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 bg-white/5 border border-white/10 text-[9px] font-mono text-muted uppercase tracking-tighter rounded"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex justify-center">
                  <button
                    onClick={() => setShowPortfolio(false)}
                    className="px-8 py-3 border border-white/15 hover:border-accent text-[10px] font-mono font-medium uppercase tracking-widest text-muted hover:text-accent transition-all rounded"
                  >
                    Close Summary
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled ? 'bg-bg/70 backdrop-blur-xl border-b border-white/8 py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          <motion.a
            href="#"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3 group"
          >
            <div className="relative w-7 h-7 border border-accent/60 flex items-center justify-center group-hover:border-accent transition-colors">
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="w-2 h-2 bg-accent rounded-full"
              />
            </div>
            <span className="font-display text-sm font-bold tracking-[0.35em] text-text uppercase">CERT LAB</span>
          </motion.a>

          <div className="hidden md:flex items-center space-x-8 text-[11px] font-mono font-medium tracking-[0.2em] uppercase">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="text-muted hover:text-text transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="btn-primary px-5 py-2 rounded text-[10px]"
            >
              Free Trial
            </motion.a>
          </div>

          <button
            className="md:hidden text-text"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl pt-28 px-8 md:hidden"
          >
            <div className="flex flex-col space-y-8 text-2xl font-display font-bold uppercase tracking-widest">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="text-text hover:text-accent transition-colors">
                  {item.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-accent">
                Free Trial
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ───────── Hero ───────── */}
      <section className="relative pt-40 md:pt-48 pb-24 md:pb-32 overflow-hidden z-10">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none grid-bg" />

        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-10 h-px bg-accent" />
            <span className="font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-accent">
              1인 보안 전문기업 · Productized Security
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
            <div>
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[76px] font-bold text-text mb-8 tracking-tight leading-[1.05]"
              >
                보안 전담팀 없이도,
                <br />
                <span className="text-gradient">대기업급 보안을.</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-lg md:text-xl text-muted font-light leading-relaxed max-w-xl mb-10"
              >
                중소·중견기업(300인 미만)과 스타트업을 위한 상품화된 보안 서비스.
                오픈소스와 AI가 보안 운영의 <span className="text-text font-medium">80%를 자동화</span>하고,
                보안전문가가 <span className="text-text font-medium">최종 검증(Sign-off) 20%</span>를 책임집니다.
                <span className="text-text font-medium"> 24시간 일하는 AI 보안 에이전트</span>로
                '1/5 가격의 엔터프라이즈급 보안'을 배달합니다.
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-wrap gap-3 mb-8"
              >
                <motion.a
                  href="#contact"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="btn-primary inline-flex items-center gap-3 px-7 py-4 rounded text-sm"
                >
                  무료 파일럿 진단 상담
                  <ArrowRight size={16} />
                </motion.a>
                <motion.a
                  href="#services"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="btn-ghost inline-flex items-center gap-3 px-7 py-4 rounded text-sm"
                >
                  5가지 상품 보기
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-widest uppercase text-muted"
              >
                <span className="inline-flex items-center gap-2 border border-accent/30 bg-accent/5 text-accent rounded-full px-3 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  파일럿 진단 파트너 모집 중
                </span>
                <span>의사결정 1일 · 착수 3일</span>
              </motion.div>
            </div>

            {/* Hero visual: Daily Security Brief mock panel */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-accent/5 blur-3xl rounded-[32px] pointer-events-none" />
              <div className="relative glass-strong rounded-2xl overflow-hidden">
                {/* window chrome */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-muted uppercase">CERT LAB — Daily Brief</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-emerald-400 uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live
                  </span>
                </div>

                <div className="p-5 md:p-6 font-mono text-[11px] leading-relaxed space-y-3">
                  <div className="flex items-center justify-between text-muted border-b border-white/8 pb-3">
                    <span>2026-11-13 · 08:00 Report</span>
                    <span className="text-accent">#daily-brief</span>
                  </div>
                  {[
                    { tag: 'WAZUH', tagColor: 'text-accent border-accent/30 bg-accent/5', text: '에이전트 42대 · 전 노드 정상 · CCE 패치 드리프트 0건' },
                    { tag: 'AISOC', tagColor: 'text-accent-2 border-accent-2/40 bg-accent-2/10', text: '경보 214건 → AI 트리아지로 오탐 198건 자동 제거' },
                    { tag: 'CRITICAL', tagColor: 'text-red-400 border-red-400/30 bg-red-400/5', text: 'CVE-2026-XXXX 원격코드실행 — 조치 가이드 발송 완료' },
                    { tag: 'SIGN-OFF', tagColor: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/5', text: '대표 최종 검토 완료 — 07:40 · 다음 점검 06시' }
                  ].map((row, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.15, duration: 0.45 }}
                      className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3"
                    >
                      <span className={`shrink-0 inline-flex items-center justify-center w-[88px] px-2 py-1 rounded border text-[9px] tracking-widest ${row.tagColor}`}>
                        {row.tag}
                      </span>
                      <span className="text-text/85 font-sans text-[12px] leading-snug">{row.text}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="px-5 md:px-6 py-3.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between">
                  <span className="font-mono text-[9px] tracking-widest text-muted uppercase">Example · 고객사 실제 브리프는 보안 등급별 차등 발송</span>
                  <span className="font-mono text-[9px] text-accent">08:00 KST</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── Why Now (규제 변화) ───────── */}
      <section id="why-now" className="py-20 md:py-24 relative z-10 border-y border-white/8 bg-surface/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
              // 01 — Why Now
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-text tracking-tight leading-[1.08]">
              ISMS-P는 이제 <span className="text-gradient-accent">상시 운영</span>입니다.
            </h2>
            <p className="text-muted font-light text-base md:text-lg leading-relaxed mt-5">
              인증 획득은 시작점일 뿐입니다. 상시 자체점검 의무화와 현장실증형 심사에서 살아남으려면,
              매일 돌아가는 점검 체계와 증적 파이프라인이 필요합니다.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {painPoints.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card card-hover rounded-2xl p-7"
              >
                <item.icon className="w-6 h-6 text-accent mb-5" />
                <div className="font-display text-4xl md:text-5xl font-bold text-gradient-accent mb-2">{item.stat}</div>
                <div className="font-display text-base font-semibold text-text mb-2">{item.title}</div>
                <p className="text-muted font-light text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Services (5 Productized Models) ───────── */}
      <section id="services" className="py-24 md:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="mb-14 md:mb-18 max-w-3xl">
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
              // 02 — Productized Services
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-text tracking-tight leading-[1.05]">
              보안을 <span className="text-gradient-accent">구독하고, 배달받으세요.</span>
            </h2>
            <p className="text-muted font-light text-base md:text-lg leading-relaxed mt-6 max-w-2xl">
              맨먼스(Man-Month) 경쟁을 하지 않습니다. 범위·납기·가격이 고정된 5가지 상품 중에서,
              우리 조직에 필요한 것만 선택하면 됩니다.
            </p>
             <p className="font-mono text-[10px] tracking-widest uppercase text-dim mt-3">
               * 표시된 금액은 예시이며 실제 견적은 상담·진단 범위에 따라 달라질 수 있습니다.
             </p>
          </div>

          <div className="space-y-4">
            {serviceLines.map((svc) => (
              <motion.div
                key={svc.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="group card card-hover rounded-2xl p-7 md:p-9 grid lg:grid-cols-[56px_1fr_220px] gap-6 md:gap-8"
              >
                <div className="flex items-start">
                  <span className="font-display text-3xl md:text-4xl font-bold text-white/15 group-hover:text-accent/60 transition-colors">
                    {svc.id}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 border border-accent/20">
                      <svc.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-[9px] tracking-widest text-accent uppercase border border-accent/30 bg-accent/5 rounded-full px-2.5 py-0.5">
                          {svc.badge}
                        </span>
                        <span className="font-mono text-[9px] tracking-widest text-muted uppercase">{svc.tag}</span>
                      </div>
                      <h3 className="font-display text-xl md:text-2xl font-bold text-text tracking-tight leading-tight group-hover:text-accent transition-colors">
                        {svc.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-muted text-[15px] leading-relaxed font-light max-w-3xl">{svc.desc}</p>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-mono text-muted">
                    <span className="inline-flex items-center gap-2"><Users size={12} className="text-accent" /> {svc.target}</span>
                    <span className="inline-flex items-center gap-2"><Cpu size={12} className="text-accent" /> {svc.stack}</span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 pt-4 border-t border-white/8">
                    {svc.outcomes.map((outcome, oi) => (
                      <div key={oi} className="flex items-start gap-2.5 text-sm text-muted group-hover:text-text/90 transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span className="font-light leading-snug">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price / CTA rail */}
                <div className="flex lg:flex-col lg:items-end lg:text-right items-center justify-between gap-4 lg:border-l lg:border-white/8 lg:pl-6 pt-5 lg:pt-1 border-t lg:border-t-0 border-white/8">
                  <div>
                    <div className="font-display text-xl md:text-2xl font-bold text-text whitespace-nowrap">{svc.price}</div>
                    <div className="font-mono text-[9px] tracking-widest text-muted uppercase mt-1.5">{svc.priceNote}</div>
                  </div>
                  <motion.a
                    href="#contact"
                    whileHover={{ x: 4 }}
                    className="group inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-widest uppercase text-muted hover:text-accent transition-colors"
                  >
                    {svc.cta} <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 한눈에 보기 표 */}
          <div className="mt-14">
            <div className="flex items-end justify-between mb-4">
              <h3 className="font-display text-lg md:text-xl font-bold text-text">상품 라인업 한눈에 보기</h3>
              <span className="font-mono text-[9px] tracking-widest uppercase text-dim">* VAT 별도 · 01~03 1차년도 주력 · 04 2차년도 확장 · 05 Add-on · 표시 금액은 예시이며 실제 견적은 상담 시 확정</span>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-white/8">
              <table className="w-full min-w-[880px] text-left text-sm">
                <thead>
                  <tr className="bg-white/[0.03] border-b border-white/8">
                    <th className="px-5 py-4 font-mono text-[10px] tracking-widest uppercase text-muted">모델</th>
                    <th className="px-5 py-4 font-mono text-[10px] tracking-widest uppercase text-muted">타깃 고객</th>
                    <th className="px-5 py-4 font-mono text-[10px] tracking-widest uppercase text-muted">핵심 스택</th>
                    <th className="px-5 py-4 font-mono text-[10px] tracking-widest uppercase text-muted">과금</th>
                    <th className="px-5 py-4 font-mono text-[10px] tracking-widest uppercase text-muted text-right">예상 단가</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8">
                  {comparisonRows.map((row) => (
                    <tr key={row.model} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4 font-medium text-text whitespace-nowrap">{row.model}</td>
                      <td className="px-5 py-4 text-muted font-light">{row.target}</td>
                      <td className="px-5 py-4 text-muted font-mono text-[11px]">{row.stack}</td>
                      <td className="px-5 py-4 text-muted font-light whitespace-nowrap">{row.billing}</td>
                      <td className="px-5 py-4 text-accent font-mono text-[12px] text-right whitespace-nowrap">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Pipeline (80/20) ───────── */}
      <section id="pipeline" className="py-24 md:py-32 relative z-10 border-y border-white/8 bg-surface/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="mb-14 max-w-3xl">
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
              // 03 — How It Works
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-text tracking-tight leading-[1.05]">
              AI가 80%를 돌리고,
              <br />
              <span className="text-gradient-accent">전문가가 20%를 보증합니다.</span>
            </h2>
            <p className="text-muted font-light text-base md:text-lg leading-relaxed mt-6 max-w-2xl">
              탐지와 공격, 분석과 리포팅까지 — 오픈소스와 AI가 전체 업무의 80%를 자동 수행합니다.
              사람이 개입하는 것은 오직 최종 검증과 Sign-off뿐입니다.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-3 mb-12">
            {pipelineSteps.map((step, i) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative card card-hover rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-accent/10 border border-accent/20">
                    <step.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="font-display text-2xl font-bold text-white/15">{step.num}</span>
                </div>
                <h3 className="font-display text-base font-bold text-text mb-2 tracking-tight">{step.title}</h3>
                <p className="text-muted font-light text-[13px] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* 80/20 bar */}
          <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <span className="font-mono text-[10px] tracking-widest uppercase text-muted">업무 분담 구조</span>
              <span className="font-mono text-[10px] tracking-widest uppercase text-dim">Man-Month 경쟁이 아닌 자동화 우선순위 설계</span>
            </div>
            <div className="flex rounded-xl overflow-hidden h-14 md:h-16 border border-white/10">
              <div className="w-[80%] bg-gradient-to-r from-accent/80 to-accent/40 flex items-center justify-center">
                <span className="font-display font-bold text-bg text-sm md:text-base">80% — 오픈소스 + AI 자동화</span>
              </div>
              <div className="w-[20%] bg-accent flex items-center justify-center">
                <span className="font-display font-bold text-bg text-sm md:text-base">20%</span>
              </div>
            </div>
            <div className="flex justify-between mt-2 font-mono text-[9px] tracking-widest uppercase text-muted">
              <span>탐지 · 공격 · 분석 · 리포트 초안</span>
              <span>전문가 검증 · Sign-off</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Legal-Safe by Design ───────── */}
      <section id="guarantee" className="py-24 md:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="mb-14 max-w-3xl">
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
              // 04 — Legal-Safe by Design
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text tracking-tight leading-[1.08]">
              합법적이고, <span className="text-gradient-accent">안전하게 점검합니다.</span>
            </h2>
            <p className="text-muted font-light text-base md:text-lg leading-relaxed mt-6 max-w-2xl">
              능동형 침투 도구를 상업적으로 사용할 때 가장 큰 리스크는 법률과 라이선스입니다.
              CERT LAB은 계약부터 실행, 전달까지 법적 안전장치를 기본으로 설계했습니다.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {legalSafeguards.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card card-hover rounded-2xl p-7 flex flex-col"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 mb-5">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold text-text mb-3 tracking-tight">{item.title}</h3>
                <p className="text-muted font-light text-sm leading-relaxed mb-5 flex-1">{item.desc}</p>
                <div className="inline-flex self-start items-center gap-2 font-mono text-[9px] font-medium text-accent tracking-wider uppercase border border-accent/30 rounded-full px-3 py-1.5 bg-accent/5">
                  <ShieldCheck size={11} />
                  {item.note}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Why pillars */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {pillars.map((pillar, i) => (
              <div key={i} className="rounded-2xl border border-white/8 bg-white/[0.02] p-6 hover:border-accent/30 transition-colors">
                <pillar.icon className="w-5 h-5 text-accent mb-4" />
                <div className="font-display text-sm md:text-base font-bold text-text mb-2">{pillar.title}</div>
                <p className="text-muted font-light text-xs leading-relaxed mb-3 hidden sm:block">{pillar.desc}</p>
                <div className="font-mono text-[8px] md:text-[9px] tracking-widest uppercase text-accent/80">{pillar.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Products (자체 개발) ───────── */}
      <section id="work" className="py-24 md:py-32 relative z-10 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="mb-14 max-w-3xl">
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
              // 05 — Built In-House
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-text tracking-tight leading-[1.05]">
              도구도 직접 <span className="text-gradient-accent">만듭니다.</span>
            </h2>
            <p className="text-muted font-light text-base md:text-lg leading-relaxed mt-6 max-w-2xl">
              진단 도구만 쓰는 것이 아니라, 인증·점검·관제를 자동화하는 제품을 직접 설계하고 운영합니다.
              이 제품들이 고객사 환경에 그대로 적용됩니다.
            </p>
          </div>

          <div className="border border-white/8 rounded-2xl overflow-hidden divide-y divide-white/8">
            {portfolioProjects.map((project, idx) => (
              <motion.div
                key={idx}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                className="group relative grid md:grid-cols-[72px_1fr_auto] gap-6 items-center p-6 md:p-8 transition-colors"
              >
                <div className="font-display text-4xl font-bold text-white/10 group-hover:text-accent/40 transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-display text-xl font-bold text-text group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                    <Layers className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-muted font-light text-sm leading-relaxed mb-3 max-w-2xl">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-accent/5 border border-accent/20 text-[9px] font-mono font-medium text-muted uppercase tracking-tighter rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <motion.a
                  href="#contact"
                  whileHover={{ x: 4 }}
                  className="hidden md:inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-widest uppercase text-muted hover:text-accent transition-colors"
                >
                  Discuss <ArrowRight size={13} />
                </motion.a>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl border border-white/8 bg-white/[0.02] px-6 md:px-8 py-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/30">
                <Youtube className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-text">CERT LAB SecuAI — YouTube</div>
                <div className="text-muted font-light text-xs">보안 자동화·AI 트리아지 실무 노트를 영상으로 공개합니다.</div>
              </div>
            </div>
            <motion.a
              href="https://www.youtube.com/@certlab_SecuAI"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="shrink-0 inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-widest uppercase text-muted hover:text-red-400 transition-colors"
            >
              Watch Channel <ExternalLink size={13} />
            </motion.a>
          </div>
        </div>
      </section>

      {/* ───────── Architect ───────── */}
      <section className="py-24 md:py-32 relative overflow-hidden z-10 border-t border-white/8 bg-surface/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-start gap-16 md:gap-24">
            <div className="w-full md:w-1/2">
              <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-6 block">
                // The Architect
              </span>
              <h3 className="font-display text-4xl md:text-5xl font-bold text-text leading-tight tracking-tight mb-8">
                컨설팅과 제품,
                <br />
                <span className="text-gradient-accent">그 사이의 간극을 메웁니다.</span>
              </h3>
              <div className="space-y-5 text-base text-muted font-light leading-relaxed tracking-tight">
                <p>
                  많은 기업들이 보안 인증을 받았음에도 실제 사고가 발생했을 때 대응하지 못하는 현실을 목격했습니다.
                  저는 보안전문가로서 쌓은{' '}
                  <span className="text-text font-medium">실전 침해 사고 대응 경험</span>을 바탕으로,
                  서류상의 보안이 아닌 실제 공격을 막아낼 수 있는 아키텍처를 구축합니다.
                </p>
                <p>
                  1인 기업이기에 가능한 방식으로 일합니다.{' '}
                  <span className="text-text font-medium">AI와 오픈소스가 80%를 자동화</span>하고,
                  저는 그 결과를 검증하고{' '}
                  <span className="text-text underline underline-offset-8 decoration-accent">이름을 걸고 보증(Sign-off)합니다.</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-6 mt-8">
                <motion.button
                  onClick={() => setShowPortfolio(true)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-widest uppercase text-muted hover:text-accent transition-colors group"
                >
                  View Portfolio <ExternalLink size={14} className="group-hover:text-accent transition-transform" />
                </motion.button>
                <motion.a
                  href="https://www.youtube.com/@certlab_SecuAI"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-widest uppercase text-muted hover:text-red-400 transition-colors group"
                >
                  Watch Insights <Youtube size={14} className="group-hover:text-red-400 transition-transform" />
                </motion.a>
              </div>
            </div>

            <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
              {[
                { icon: Terminal, label: 'Offensive' },
                { icon: ShieldCheck, label: 'Defensive' },
                { icon: Cpu, label: 'Automation' },
                { icon: Globe, label: 'Compliance' }
              ].map((box, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 300, damping: 25 }}
                  whileHover={{ y: -6 }}
                  className="card card-hover aspect-square flex flex-col items-center justify-center p-6 rounded-2xl group"
                >
                  <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-accent/10 border border-accent/20">
                    <box.icon className="w-6 h-6 text-accent" />
                  </div>
                  <span className="font-mono text-[10px] font-medium tracking-wider uppercase text-muted group-hover:text-accent transition-colors">
                    {box.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="py-24 md:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
            <div>
              <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
                // 06 — FAQ
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-text tracking-tight leading-[1.08]">
                자주 묻는
                <br />
                <span className="text-gradient-accent">질문들.</span>
              </h2>
              <p className="text-muted font-light text-base leading-relaxed mt-6">
                계약, 합법성, 라이선스, 가격 — 1인 보안 서비스를 고를 때 반드시 확인해야 할 질문들에 솔직하게 답합니다.
              </p>
              <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-accent/25 bg-accent/5 px-5 py-4">
                <FileCheck2 className="w-5 h-5 text-accent shrink-0" />
                <p className="text-sm text-text/90 leading-snug">
                  초기 2~3개 기업에는 <span className="text-accent font-medium">원가 수준의 파일럿 진단</span>을 제공하고 있습니다.
                </p>
              </div>
            </div>

            <div className="divide-y divide-white/8 border border-white/8 rounded-2xl overflow-hidden">
              {faqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={i} className="bg-white/[0.02]">
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-6 text-left px-6 md:px-7 py-5 md:py-6 hover:bg-white/[0.03] transition-colors"
                    >
                      <span className="font-display text-base md:text-lg font-semibold text-text leading-snug">{faq.q}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-muted transition-transform duration-300 ${isOpen ? 'rotate-180 text-accent' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 md:px-7 pb-6 -mt-1">
                        <p className="text-muted font-light text-sm md:text-[15px] leading-relaxed border-l-2 border-accent/40 pl-4">{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Contact ───────── */}
      <section id="contact" className="py-24 md:py-32 relative z-10 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-6 block">
                // 07 — Contact
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-bold text-text tracking-tight leading-[1.02] mb-8">
                <span className="text-gradient">Let's Secure</span>
                <br />
                Future.
              </h2>
              <p className="text-lg text-muted font-light tracking-tight leading-relaxed mb-12">
                파일럿 진단, 인증 준비, 납품 전 모의해킹 —
                <br />
                상황을 알려주시면 24시간 내 맞춤 제안을 보내드립니다.
              </p>

              <div className="space-y-3 mb-10">
                <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase block mb-3">Direct Contact</span>
                <motion.a
                  href="mailto:gimjonghwan319@gmail.com"
                  whileHover={{ x: 4 }}
                  className="group inline-flex items-center gap-3 text-lg md:text-2xl font-display font-bold text-text hover:text-accent transition-colors border-b border-white/15 pb-2"
                >
                  gimjonghwan319@gmail.com
                  <Mail className="group-hover:text-accent transition-transform group-hover:translate-x-1" size={20} />
                </motion.a>
              </div>

              <div className="space-y-3">
                {[
                  { title: '대표 직접 수행', desc: '제안부터 납품까지 단일 책임자' },
                  { title: '빠른 착수', desc: '의사결정 1일, 착수 3일 이내' },
                  { title: 'Sign-off 보증', desc: '모든 산출물에 대표의 이름을 겁니다' }
                ].map((card, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 4 }}
                    className="card rounded-xl p-5 border-l-2 border-l-accent/60"
                  >
                    <div className="font-display text-sm font-bold text-text mb-1">{card.title}</div>
                    <div className="font-mono text-[10px] tracking-widest uppercase text-muted">{card.desc}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-strong p-8 md:p-10 rounded-2xl relative group"
            >
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
              <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                <div>
                  <h3 className="font-display text-2xl font-bold text-text mb-2">무료 파일럿 진단 상담</h3>
                  <p className="text-muted font-light text-sm">관심 상품과 현황을 남겨주시면 24시간 내 회신드립니다.</p>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-name" className="font-mono text-[10px] tracking-widest uppercase text-muted">Name / Organization</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="input-dark w-full rounded-lg px-4 py-3.5 text-sm"
                    placeholder="성함 또는 기업명을 입력해주세요"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="font-mono text-[10px] tracking-widest uppercase text-muted">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="input-dark w-full rounded-lg px-4 py-3.5 text-sm"
                    placeholder="회신받으실 이메일을 입력해주세요"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-service" className="font-mono text-[10px] tracking-widest uppercase text-muted">Interested In</label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="input-dark w-full rounded-lg px-4 py-3.5 text-sm appearance-none cursor-pointer"
                    style={{ colorScheme: 'dark' }}
                  >
                    <option value="" disabled>관심 상품을 선택해주세요</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="font-mono text-[10px] tracking-widest uppercase text-muted">Message</label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="input-dark w-full rounded-lg px-4 py-3.5 text-sm resize-none"
                    placeholder="현황, 고민, 목표 일정을 적어주시면 큰 도움이 됩니다."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className={`w-full py-4 rounded font-mono text-[11px] font-bold tracking-widest uppercase transition-all ${
                    formStatus === 'success'
                      ? 'bg-emerald-500 text-bg'
                      : formStatus === 'error'
                      ? 'bg-red-500 text-white'
                      : 'btn-primary'
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  {formStatus === 'sending'
                    ? 'Sending...'
                    : formStatus === 'success'
                    ? 'Inquiry Sent Successfully'
                    : formStatus === 'error'
                    ? 'Failed. Try Again?'
                    : 'Send Inquiry'}
                </motion.button>

                {formStatus === 'success' && (
                  <p className="font-mono text-[11px] text-emerald-400 text-center tracking-wider animate-pulse">
                    문의가 정상적으로 접수되었습니다! 곧 연락드리겠습니다.
                  </p>
                )}
                {formStatus === 'error' && formError && (
                  <p className="font-mono text-[11px] text-red-400 text-center tracking-wider">{formError}</p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── Footer ───────── */}
      <footer className="py-14 border-t border-white/8 bg-bg/60 relative z-10">
        <motion.div
          className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="flex items-center space-x-3" whileHover={{ x: 3 }}>
            <div className="w-6 h-6 border border-accent/60 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-accent rounded-full" />
            </div>
            <span className="font-display text-[11px] font-bold tracking-[0.4em] text-text uppercase">CERT LAB</span>
          </motion.div>

          <motion.div className="flex flex-col items-center md:items-end gap-2 text-center md:text-right">
            <p className="font-mono text-[10px] tracking-widest text-muted uppercase">
              © 2026 CERT Security Lab. All Rights Reserved.
            </p>
            <p className="font-mono text-[9px] tracking-[0.2em] text-dim uppercase">
              Productized Security · Based in Seoul
            </p>
            <div className="flex items-center gap-6 mt-3">
              <a
                href="mailto:gimjonghwan319@gmail.com"
                className="font-mono text-[10px] tracking-widest uppercase text-muted hover:text-accent transition-colors"
              >
                Email
              </a>
              <a
                href="https://www.youtube.com/@certlab_SecuAI"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-widest uppercase text-muted hover:text-red-400 transition-colors"
              >
                YouTube
              </a>
              <a
                href="#services"
                className="font-mono text-[10px] tracking-widest uppercase text-muted hover:text-accent transition-colors"
              >
                Services
              </a>
            </div>
          </motion.div>
        </motion.div>
      </footer>
    </div>
  );
};

export default App;
