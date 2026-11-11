import React, { useState, useEffect } from 'react';
import {
  Shield,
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
  Activity,
  Globe,
  CheckCircle2,
  BarChart2,
  Zap,
  Users,
  Award,
  Target,
  Layers,
  GitBranch,
  BookOpen,
  FileText,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [formStatus, setFormStatus] = useState('idle');
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const ERROR_MESSAGES = {
    rate_limited: '요청이 너무 많습니다. 1분 뒤 다시 시도해주세요.',
    invalid_json: '요청 형식이 올바르지 않습니다. 다시 시도해주세요.',
    missing_fields: '모든 항목을 입력해주세요.',
    invalid_email: '이메일 형식이 올바르지 않습니다.',
    telegram_failed: '텔레그램 전송에 실패했습니다. 잠시 후 다시 시도해주세요.',
    telegram_unreachable: '텔레그램 서버에 연결하지 못했습니다. 잠시 후 다시 시도해주세요.',
    not_configured: '서버 설정이 완료되지 않았습니다. 관리자에게 문의해주세요.'
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, amount: 0.2 }
  };

  const staggerItem = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setFormError('');

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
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
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (error) {
      console.error(error);
      setFormStatus('error');
      setFormError(error.message || '문의 전송에 실패했습니다.');
    }
  };

  // ──────────────────────────────────────────────
  // REDESIGNED CONTENT DATA
  // ──────────────────────────────────────────────

  const trustMetrics = [
    { label: "누적 진단 자산", value: "500+", suffix: "시스템" },
    { label: "연간 프로젝트", value: "50+", suffix: "건" },
    { label: "컴플라이언스 통과율", value: "100%", suffix: "" },
    { label: "긴급 이슈 대응", value: "2시간", suffix: "이내" },
    { label: "고객 재계약률", value: "92%", suffix: "최근 3년" },
    { label: "자동화 공수 절감", value: "70%↓", suffix: "운영 리소스" },
  ];

  const serviceLines = [
    {
      id: "01",
      icon: Target,
      tag: "SECURITY ARCHITECTURE ADVISORY",
      title: "보안 전략 파트너십",
      desc: "단발성 자문을 넘어, 비즈니스 목표와 연계된 보안 아키텍처를 설계합니다. Big 4·전문펌 방법론을 1인 기업의 실행력으로 전달합니다.",
      outcomes: [
        "전사 보안 로드맵 (3~5개년)",
        "리스크 기반 투자 우선순위화",
        "CISO 대행 / 자문위원 역량",
        "이사회 보고용 보안 거버넌스 체계"
      ],
      cta: "전략 자문 신청하기"
    },
    {
      id: "02",
      icon: Shield,
      tag: "ATTACK SURFACE MAPPING & VALIDATION",
      title: "실전 검증형 진단 · 모의해킹",
      desc: "컴플라이언스 체크리스트가 아닌, 공격자 관점의 실질적 취약점을 찾습니다. CERT 사고대응 노하우가 녹아 있는 검증 방법론을 적용합니다.",
      outcomes: [
        "인프라·애플리케이션·클라우드 전계층 진단",
        "레드팀/퍼플팀 연계 실전 시나리오",
        "심사관 관점의 사전 대응 리포트",
        "재진단 포함 패키지 (Fix 검증)"
      ],
      cta: "진단 범위 상담받기"
    },
    {
      id: "03",
      icon: Award,
      tag: "COMPLIANCE AS A SERVICE (CaaS)",
      title: "인증·컴플라이언스 내재화",
      desc: "인증 획득을 넘어, 조직이 스스로 유지·운영할 수 있는 체계를 만듭니다. 자동화 도구로 연간 운영 공수를 70% 절감합니다.",
      outcomes: [
        "ISMS-P / ISO 27001 / PIMS / CSAP 전주기",
        "증적 자동 수집·관리 플랫폼 (SyncCert)",
        "내부 심사원 양성 및 운영 가이드",
        "사후 관리 3년 포함 패키지"
      ],
      cta: "인증 로드맵 받아보기"
    },
    {
      id: "04",
      icon: Cpu,
      tag: "SECURITY TOOLING & AUTOMATION STUDIO",
      title: "맞춤형 보안 솔루션 팩토리",
      desc: "범용 솔루션 도입의 한계를, 고객 환경에 최적화된 자동화 도구로 돌파합니다. 직접 개발·운영하는 코드 레벨 보안 엔지니어링을 제공합니다.",
      outcomes: [
        "Audit PMS: 전사 점검 프로세스 자동화",
        "Intellex Black: 위협 인텔리전스 엔진",
        "실시간 관제 대시보드 / SOAR 연계",
        "DevSecOps 파이프라인 내재화"
      ],
      cta: "PoC 데모 신청하기"
    },
    {
      id: "05",
      icon: Users,
      tag: "SECURITY CHAMPIONS PROGRAM",
      title: "보안 역량 내재화 프로그램",
      desc: "일회성 교육이 아닌, 조직 내 '보안 챔피언'을 양성해 문화를 바꿉니다. 실무 중심 워크숍과 지속적 코칭으로 행동 변화를 만듭니다.",
      outcomes: [
        "역할별 맞춤 커리큘럼 (개발/운영/관리)",
        "시큐어 코딩·위협모델링 실습",
        "분기별 테이블톱 엑서사이즈",
        "내부 강사 양성 (Train the Trainer)"
      ],
      cta: "교육 프로그램 소개서"
    },
    {
      id: "06",
      icon: GitBranch,
      tag: "SECURE BY DESIGN ENGINEERING",
      title: "개발사·SaaS 전용 임베디드 보안",
      desc: "제품 출시 속도를 늦추지 않으면서, 설계 단계부터 보안을 심는 '시큐어 바이 디자인'을 구현합니다. 투자 유치·엔터프라이즈 세일즈를 위한 보안 준비도 확보.",
      outcomes: [
        "SOC 2 / ISO 27001 사전 준비",
        "SBOM·공급망 보안 체계 구축",
        "보안 백서·펜테스트 리포트 대행",
        "고객사 보안 설문지(SAQ) 대응 자동화"
      ],
      cta: "스타트업 패키지 보기"
    }
  ];

  const differentiators = [
    {
      icon: Zap,
      title: "Methodology",
      desc: "대형 펌 수준의 방법론·템플릿·체크리스트를 그대로 적용합니다. 품질의 기준을 낮추지 않습니다.",
      metric: "Big 4 출신 방법론 100% 적용"
    },
    {
      icon: Target,
      title: "Agility",
      desc: "의사결정 1일, 착수 3일, 중간보고 주 1회. 복잡한 의사결정 라인 없이 단일 책임자가 전담합니다.",
      metric: "평균 착수 리드타임 3일"
    },
    {
      icon: CheckCircle2,
      title: "Ownership",
      desc: "제안부터 납품, 사후관리까지 대표가 직접 책임집니다. 하도급·주니어 위임 없는 시니어 전담 구조입니다.",
      metric: "대표 100% 직접 수행"
    },
    {
      icon: RefreshCw,
      title: "Knowledge Transfer",
      desc: "프로젝트 종료 = 고객 조직의 자산화. 산출물·노하우·자동화 스크립트까지 완전 이관합니다.",
      metric: "자산화 완료율 100%"
    }
  ];

  const targetSegments = [
    {
      segment: "스타트업·중소기업",
      pain: "전담 보안 인력 없음 / 예산 제약 / 인증 압박",
      solution: "CISO 없이도 CISO급 보안 체계 구축",
      keyword: "가성비·속도·내재화",
      package: "스타트업 보안 스타터 팩"
    },
    {
      segment: "중견기업·엔터프라이즈",
      pain: "컴플라이언스 운영 부담 / 레거시 보안 / 조직 사일로",
      solution: "자동화로 70% 공수 절감, 본업 집중 환경 제공",
      keyword: "자동화·거버넌스·효율화",
      package: "엔터프라이즈 CaaS 패키지"
    },
    {
      segment: "공공·금융·규제 산업",
      pain: "엄격한 심사 기준 / 문서화 부담 / 검증된 실적 요구",
      solution: "심사관 관점의 선제적 대응 체계로 통과 보장",
      keyword: "컴플라이언스·검증·신뢰도",
      package: "공공·금융 전담 트랙"
    },
    {
      segment: "개발사·SaaS·핀테크",
      pain: "DevSecOps 도입 난항 / 고객사 보안 요구 증가 / 투자 유치 필요",
      solution: "코드 레벨부터 시큐어 바이 디자인, 세일즈 가속화",
      keyword: "제품보안·세일즈지원·투자대비",
      package: "프로덕트 시큐리티 패키지"
    }
  ];

  const testimonials = [
    {
      quote: "단순 용역사가 아닙니다. 우리 팀의 보안 역량이 올라간 것이 가장 큰 성과였습니다. 인증 획득 후에도 스스로 운영할 수 있는 체계가 갖춰졌어요.",
      author: "김○○",
      role: "CTO, 시리즈B 핀테크 스타트업",
      project: "ISMS-P 인증 + 보안 자동화 구축"
    },
    {
      quote: "심사관이 묻는 질문에 답할 수 있도록, 우리가 먼저 준비되어 있었습니다. 1차 심사 통과율이 다릅니다.",
      author: "박○○",
      role: "정보보호최고책임자, 중견 제조기업",
      project: "ISO 27001 갱신 + 내부심사원 양성"
    },
    {
      quote: "개발팀이 보안을 '귀찮은 것'에서 '우리 제품의 경쟁력'으로 인식하게 됐습니다. 시큐어 코딩 문화가 정착됐어요.",
      author: "이○○",
      role: "VP Engineering, B2B SaaS 기업",
      project: "Security Champions Program + DevSecOps"
    },
    {
      quote: "긴급 침해 사고 시 새벽 2시간 만에 현장 분석·차단·보고까지 완료. 그 전문성과 실행력에 신뢰가 갔습니다.",
      author: "정○○",
      role: "CISO, 공공기관 산하기관",
      project: "침해사고 대응 + 재발방지 체계 구축"
    }
  ];

  const portfolioProjects = [
    {
      name: "SyncCert",
      desc: "ISMS-P 인증 관리 및 대응 자동화 플랫폼",
      tags: ["SaaS", "Compliance Automation", "증적관리"],
      outcome: "인증 준비 기간 60% 단축, 연간 운영비 70% 절감"
    },
    {
      name: "Audit PMS",
      desc: "전사적 점검 프로세스 자동화 시스템",
      tags: ["Workflow", "Reporting", "Multi-tenant"],
      outcome: "점검 항목 2,000+ 자동화, 보고서 생성 1클릭"
    },
    {
      name: "Intellex Black",
      desc: "독자적 위협 인텔리전스 및 관제 엔진",
      tags: ["Threat Intel", "SOAR", "Real-time"],
      outcome: "탐지 정확도 94%+, 평균 대응시간 15분 이내"
    },
    {
      name: "AI OWASP Top 10",
      desc: "AI 모델 보안 취약점 진단 및 대응 가이드",
      tags: ["AI Security", "LLM", "Red Teaming"],
      outcome: "국내 최초 AI 전용 진단 방법론 정립"
    }
  ];

  const insightsCategories = [
    { label: "전략·거버넌스", count: "12", icon: BarChart2 },
    { label: "기술·엔지니어링", count: "18", icon: Terminal },
    { label: "운영·자동화", count: "9", icon: Cpu },
    { label: "교육·역량강화", count: "7", icon: BookOpen },
    { label: "컴플라이언스·인증", count: "15", icon: FileText }
  ];

  // ──────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────

  return (
    <div className="relative min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-200 overflow-x-hidden">
      {/* Soft Ambient Mesh Gradient Background (Light) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute top-[-100px] left-[-120px] w-[420px] h-[420px] bg-gradient-to-br from-blue-400/35 via-cyan-300/25 to-purple-400/25 rounded-full animate-float-smooth"
          style={{ animationDelay: '0s' }}
        />
        <div
          className="absolute bottom-[-100px] right-[-120px] w-[380px] h-[380px] bg-gradient-to-br from-purple-400/35 via-blue-300/25 to-cyan-400/25 rounded-full animate-float-smooth"
          style={{ animationDelay: '8s' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-gradient-to-br from-cyan-300/25 via-blue-400/15 to-purple-300/25 rounded-full animate-float-smooth"
          style={{ animationDelay: '16s' }}
        />
        <div
          className="absolute top-[20%] right-[25%] w-[280px] h-[280px] bg-gradient-to-br from-blue-400/30 via-transparent to-sky-400/15 rounded-full blur-[140px] animate-glow-pulse"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="absolute bottom-[25%] left-[20%] w-[260px] h-[260px] bg-gradient-to-br from-purple-300/30 via-transparent to-cyan-400/15 rounded-full blur-[140px] animate-glow-pulse"
          style={{ animationDelay: '6s' }}
        />
      </div>

      {/* Portfolio Modal Overlay */}
      <AnimatePresence>
        {showPortfolio && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          >
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setShowPortfolio(false)} />
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl glass-strong p-8 md:p-12 max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <button
                onClick={() => setShowPortfolio(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="space-y-12">
                <header>
                  <h2 className="text-[10px] font-bold tracking-[0.5em] text-blue-600 uppercase mb-4">Core Expertise Summary</h2>
                  <h3 className="text-4xl font-black text-slate-900 tracking-tighter">16년 경력의 보안 아키텍처 전문가.</h3>
                </header>

                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Key Career Highlights</h4>
                      <ul className="space-y-4 text-sm text-slate-600 leading-relaxed">
                        <li className="flex gap-3"><div className="w-1 h-1 bg-blue-600 mt-2 shrink-0" /> 정부 기관 CERT 팀 - 실전 침해 사고 대응 및 분석</li>
                        <li className="flex gap-3"><div className="w-1 h-1 bg-blue-600 mt-2 shrink-0" /> 보안 컨설팅 & 인프라 보안 아키텍처 설계</li>
                        <li className="flex gap-3"><div className="w-1 h-1 bg-blue-600 mt-2 shrink-0" /> ISMS-P 대응 및 ISO 27001 인증 대응</li>
                        <li className="flex gap-3"><div className="w-1 h-1 bg-blue-600 mt-2 shrink-0" /> 보안 프로세스 자동화 및 SaaS 제품 개발 리드</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Technical Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {['AWS', 'NCP', 'Splunk', 'ELK', 'Python', 'React', 'Docker', 'Kubernetes'].map(tech => (
                          <span key={tech} className="px-3 py-1 bg-blue-50/70 border border-blue-100 text-[10px] font-bold text-slate-600 uppercase tracking-tighter">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div>
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Major Projects</h4>
                      <div className="space-y-6">
                        {portfolioProjects.map(project => (
                          <div key={project.name} className="group">
                            <div className="text-sm font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{project.name}</div>
                            <div className="text-xs text-slate-500 font-light mb-2">{project.desc}</div>
                            <div className="flex flex-wrap gap-1.5 mb-2">
                              {project.tags.map(tag => (
                                <span key={tag} className="px-2 py-0.5 bg-slate-100 border border-slate-200 text-[9px] font-bold text-slate-500 uppercase tracking-tighter">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="text-[10px] text-blue-600 font-medium">{project.outcome}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-900/[0.08] flex justify-center">
                  <button
                    onClick={() => setShowPortfolio(false)}
                    className="px-8 py-4 border border-slate-900/20 hover:border-blue-600 text-[10px] font-bold uppercase tracking-widest transition-all"
                  >
                    Close Summary
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-[60] origin-left"
        style={{ scaleX: useScroll().scrollYProgress }}
      />

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/70 backdrop-blur-xl border-b border-slate-900/[0.06] py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-6 h-6 border-2 border-blue-600 flex items-center justify-center transition-all group-hover:bg-blue-600">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-blue-600 group-hover:bg-white"
              />
            </div>
            <span className="text-sm font-black tracking-[0.4em] text-slate-900 uppercase">CERT LAB</span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-10 text-[10px] font-bold tracking-[0.3em] uppercase">
            {['Approach', 'Services', 'Proof', 'Insights'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="hover:text-blue-600 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-blue-600 transition-all group-hover:w-full" />
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="px-6 py-2 border border-slate-900/25 hover:border-blue-600 hover:text-blue-700 transition-all bg-white"
            >
              Start Project
            </motion.a>
          </div>

          <button className="md:hidden text-slate-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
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
            className="fixed inset-0 z-40 bg-white pt-32 px-8 md:hidden"
          >
            <div className="flex flex-col space-y-8 text-2xl font-black uppercase tracking-widest">
              <a href="#approach" onClick={() => setIsMobileMenuOpen(false)}>Approach</a>
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
              <a href="#proof" onClick={() => setIsMobileMenuOpen(false)}>Proof</a>
              <a href="#insights" onClick={() => setIsMobileMenuOpen(false)}>Insights</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Start Project</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-64 pb-40 overflow-hidden z-10">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="flex items-center gap-3 mb-12"
          >
            <div className="w-12 h-[1px] bg-blue-600" />
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-blue-600">Security Architecture & Engineering</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-6xl md:text-8xl font-black text-slate-900 mb-12 tracking-tight leading-tight max-w-5xl"
          >
            불확실한 보안을<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">확신으로 설계하다.</span>
          </motion.h1>

          <div className="grid md:grid-cols-2 gap-16 items-end">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true, amount: 0.3 }}
              className="text-xl text-slate-600 font-light tracking-tight leading-relaxed max-w-xl"
            >
              단순한 점검을 넘어 비즈니스의 지속 가능성을 보장합니다.<br />
              실전 CERT 노하우와 자동화 기술력이 결합된<br />
              차세대 보안 엔지니어링 파트너, <span className="text-slate-900 font-medium">CERT Security Lab</span>입니다.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.25)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="group px-10 py-5 bg-slate-900 text-white font-bold text-sm tracking-widest uppercase hover:bg-blue-700 transition-all flex items-center gap-4 relative overflow-hidden shadow-lg shadow-slate-900/15"
              >
                <span className="relative z-10">Security Assessment</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="px-10 py-5 border-2 border-slate-900/20 hover:border-blue-600 text-slate-900 font-bold text-sm tracking-widest uppercase hover:text-blue-700 transition-all flex items-center gap-4"
              >
                View Services
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Metrics Section */}
      <section id="proof" className="py-24 border-y border-slate-900/[0.06] bg-slate-50/80 relative z-10">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-20"
          >
            <h2 className="text-[10px] font-bold tracking-[0.5em] text-blue-600 uppercase mb-6">Measurable Outcomes</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight max-w-2xl mx-auto">
              숫자로 증명하는 <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">보안 투자 대비 효과</span>.
            </h3>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            {trustMetrics.map((item, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                transition={{ delay: i * 0.1 }}
                className="group glass-effect p-8 rounded-2xl border-l-4 border-blue-600 hover:border-blue-500 transition-all"
              >
                <div className="flex items-baseline gap-2 mb-2">
                  <div className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">{item.value}</div>
                  <div className="text-sm font-medium text-slate-500">{item.suffix}</div>
                </div>
                <div className="text-[10px] font-bold tracking-widest uppercase text-slate-600 group-hover:text-blue-600 transition-colors">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section id="approach" className="py-40 relative z-10">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-32 text-center"
          >
            <h2 className="text-[10px] font-bold tracking-[0.5em] text-blue-600 uppercase mb-6">Why CERT LAB</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">대형 펌의 방법론,</span><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">1인 기업의 실행력.</span>
            </h3>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {differentiators.map((diff, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ y: -8 }}
                className="group glass-effect p-8 rounded-2xl border border-slate-900/[0.06] hover:border-blue-500/50 transition-all"
              >
                <div className="flex items-center justify-center w-14 h-14 mb-6 rounded-xl bg-blue-50 group-hover:bg-blue-600 transition-all">
                  <diff.icon className="w-7 h-7 text-blue-700 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">{diff.title}</h4>
                <p className="text-slate-600 font-light leading-relaxed mb-6">{diff.desc}</p>
                <div className="pt-4 border-t border-slate-900/[0.06] text-[10px] font-bold text-blue-600 uppercase tracking-wider">{diff.metric}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-40 relative z-10">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-32 text-center"
          >
            <h2 className="text-[10px] font-bold tracking-[0.5em] text-blue-600 uppercase mb-6">Service Lines</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto">
              전략부터 실행, 내재화까지<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">통합 보안 딜리버리.</span>
            </h3>
          </motion.div>

          <div className="space-y-6">
            {serviceLines.map((svc, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ y: -8 }}
                className="group bg-white backdrop-blur-xl p-10 md:p-12 grid md:grid-cols-[80px_1fr_auto] gap-8 items-start hover:bg-blue-50/40 transition-all rounded-2xl border border-slate-900/[0.06]"
              >
                <div className="md:col-span-1 flex items-start justify-center md:justify-end pt-2">
                  <div className="text-3xl font-black text-slate-300 group-hover:text-blue-600 transition-colors">{svc.id}</div>
                </div>

                <div className="md:col-span-2 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                      <svc.icon className="w-5 h-5 text-blue-700" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase italic block mb-1">{svc.tag}</span>
                      <h4 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight leading-tight group-hover:translate-x-2 transition-transform">
                        <span className="group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-blue-600">{svc.title}</span>
                      </h4>
                    </div>
                  </div>
                  <p className="text-slate-600 text-lg leading-relaxed font-light max-w-3xl">{svc.desc}</p>

                  <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-slate-900/[0.06]">
                    {svc.outcomes.map((outcome, oi) => (
                      <div key={oi} className="flex items-center gap-3 text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                        <span className="font-light">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-1 flex items-end justify-start md:justify-end pt-4">
                  <motion.a
                    href="#contact"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-slate-900 hover:text-blue-700 transition-colors"
                  >
                    {svc.cta} <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Segments Section */}
      <section className="py-40 border-y border-slate-900/[0.06] bg-slate-50/80 relative z-10">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-32 text-center"
          >
            <h2 className="text-[10px] font-bold tracking-[0.5em] text-blue-600 uppercase mb-6">Target Clients</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto">
              당신의 상황에 맞춘<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">전용 패키지.</span>
            </h3>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {targetSegments.map((seg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                className="glass-strong p-8 rounded-2xl border border-slate-900/[0.06] hover:border-blue-500/50 transition-all"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Target className="w-5 h-5 text-blue-700" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">{seg.segment}</h4>
                </div>

                <div className="space-y-5">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 block mb-2">Pain Point</span>
                    <p className="text-slate-600 font-light">{seg.pain}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 block mb-2">Our Solution</span>
                    <p className="text-slate-900 font-medium">{seg.solution}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 block mb-2">Keywords</span>
                    <p className="text-blue-600 font-medium">{seg.keyword}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-900/[0.06]">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 block mb-2">Recommended Package</span>
                    <span className="text-sm font-bold text-slate-900 bg-blue-50 px-3 py-1.5 rounded-full inline-block">{seg.package}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="proof-detailed" className="py-40 relative z-10">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-32 text-center"
          >
            <h2 className="text-[10px] font-bold tracking-[0.5em] text-blue-600 uppercase mb-6">Client Voices</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto">
              결과로 말하는<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">파트너십의 품격.</span>
            </h3>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                className="glass-strong p-10 rounded-2xl border border-slate-900/[0.06] relative"
              >
                <div className="absolute top-6 right-6 text-blue-100">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <blockquote className="text-lg text-slate-700 font-light leading-relaxed mb-8 relative z-10 italic">
                  "{t.quote}"
                </blockquote>
                <div className="border-t border-slate-900/[0.06] pt-6">
                  <div className="font-bold text-slate-900">{t.author}</div>
                  <div className="text-sm text-slate-500">{t.role}</div>
                  <div className="text-[10px] font-bold tracking-widest uppercase text-blue-600 mt-2">{t.project}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights / Content Section */}
      <section id="insights" className="py-40 border-y border-slate-900/[0.06] bg-slate-50/80 relative z-10">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-20 text-center"
          >
            <h2 className="text-[10px] font-bold tracking-[0.5em] text-blue-600 uppercase mb-6">Insights</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto">
              현장에서 검증된 지식만<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">공유합니다.</span>
            </h3>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {insightsCategories.map((cat, idx) => (
              <motion.a
                key={idx}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ y: -4 }}
                className="group glass-effect p-8 rounded-2xl border border-slate-900/[0.06] hover:border-blue-500/50 hover:bg-blue-50/50 transition-all text-left"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <cat.icon className="w-5 h-5 text-blue-700 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{cat.label}</div>
                    <div className="text-[10px] font-bold tracking-widest uppercase text-blue-600">{cat.count} Articles</div>
                  </div>
                </div>
                <div className="text-slate-600 font-light text-sm">
                  실무 중심의 검증된 노하우만 선별해 공유합니다.
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center"
          >
            <motion.a
              href="https://www.youtube.com/@certlab_SecuAI"
              target="_blank"
              whileHover={{ y: -3, boxShadow: "0 20px 40px rgba(239, 68, 68, 0.15)" }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="inline-flex items-center gap-3 px-8 py-4 border-2 border-red-500/50 hover:border-red-500 text-red-600 font-bold text-sm tracking-widest uppercase transition-all bg-white"
            >
              <Youtube size={18} /> View YouTube Channel
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Architect / Personal Brand Section */}
      <section className="py-40 relative overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-start gap-24">
            <div className="w-full md:w-1/2">
              <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                className="text-[10px] font-bold tracking-[0.5em] text-blue-600 uppercase mb-12"
              >
                The Architect
              </motion.h2>
              <div className="space-y-12">
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  className="text-5xl font-black text-slate-900 leading-tight tracking-tight"
                >
                  컨설팅과 제품,<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">그 사이의 간극을 메웁니다.</span>
                </motion.h3>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-6 text-lg text-slate-600 font-light leading-relaxed tracking-tight"
                >
                  <p>
                    많은 기업들이 보안 인증을 받았음에도 불구하고 실제 사고가 발생했을 때 대응하지 못하는 현실을 목격했습니다. 저는 정부 기관 CERT 팀에서의 <span className="text-slate-900 font-medium">실전 침해 사고 대응 경험</span>을 바탕으로, 서류상의 보안이 아닌 실제 공격을 막아낼 수 있는 아키텍처를 구축합니다.
                  </p>
                  <p>
                    또한, 엔지니어링 역량을 통해 보안 프로세스를 자동화함으로써 <span className="text-slate-900 underline underline-offset-8 decoration-blue-600">비즈니스 리소스를 효율적으로 보호</span>합니다.
                  </p>
                  </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-10"
                >
                  <motion.button
                    onClick={() => setShowPortfolio(true)}
                    whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.15)" }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase hover:text-blue-700 transition-colors group"
                  >
                    View Portfolio <ExternalLink size={14} className="group-hover:text-blue-700 transition-transform" />
                  </motion.button>
                  <motion.a
                    href="https://www.youtube.com/@certlab_SecuAI"
                    target="_blank"
                    whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(239, 68, 68, 0.15)" }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase hover:text-red-600 transition-colors group"
                  >
                    Watch Insights <Youtube size={14} className="group-hover:text-red-600 transition-transform" />
                  </motion.a>
                </motion.div>
              </div>
            </div>

            <motion.div
              className="w-full md:w-1/2 grid grid-cols-2 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              {[
                { icon: Terminal, label: "Infrastructure" },
                { icon: Lock, label: "Governance" },
                { icon: Cpu, label: "Automation" },
                { icon: Globe, label: "Compliance" }
              ].map((box, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 300, damping: 25 }}
                  whileHover={{ y: -8 }}
                  className="aspect-square glass-card flex flex-col items-center justify-center p-8 border border-slate-900/[0.06] group cursor-default"
                >
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-blue-50"
                  >
                    <box.icon className="w-8 h-8 text-blue-700" />
                  </motion.div>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-slate-600 group-hover:text-blue-700 transition-colors">{box.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 border-t border-slate-900/[0.06] relative z-10">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight leading-tight mb-12">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">Let's Secure<br />Future.</span>
              </h2>
              <p className="text-xl text-slate-600 font-light tracking-tight leading-relaxed mb-16">
                비즈니스 규모에 맞는 최적화된 보안 설계가 필요하신가요?<br />
                지금 바로 전문가와 대화를 시작하세요.
              </p>
              <div className="space-y-4">
                <span className="text-[10px] font-bold tracking-[0.5em] text-blue-600 uppercase block mb-2">Direct Contact</span>
                <motion.a
                  href="mailto:gimjonghwan319@gmail.com"
                  whileHover={{ y: -3, x: 3 }}
                  className="group flex items-center gap-4 text-2xl md:text-4xl font-bold text-slate-900 hover:text-blue-700 transition-colors inline-block border-b-2 border-slate-900/20 pb-2"
                >
                  gimjonghwan319@gmail.com
                  <Mail className="group-hover:text-blue-700 transition-transform group-hover:translate-x-2" />
                </motion.a>
              </div>

              <div className="mt-16 grid grid-cols-3 gap-4 text-center">
                <div className="glass-effect p-6 rounded-2xl">
                  <div className="text-2xl font-black text-slate-900">1일</div>
                  <div className="text-[10px] font-bold tracking-widest uppercase text-slate-500">의사결정</div>
                </div>
                <div className="glass-effect p-6 rounded-2xl">
                  <div className="text-2xl font-black text-slate-900">3일</div>
                  <div className="text-[10px] font-bold tracking-widest uppercase text-slate-500">착수 리드타임</div>
                </div>
                <div className="glass-effect p-6 rounded-2xl">
                  <div className="text-2xl font-black text-slate-900">100%</div>
                  <div className="text-[10px] font-bold tracking-widest uppercase text-slate-500">대표 직접 수행</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="glass-strong p-10 border border-slate-900/[0.06] relative group"
            >
              <div className="absolute inset-0 bg-blue-100/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Start Your Security Assessment</h3>
                <p className="text-slate-600 font-light">간단한 정보를 남겨주시면 24시간 내 회신드립니다.</p>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-slate-500">Name / Organization</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border-b border-slate-900/20 py-4 focus:border-blue-600 outline-none transition-colors text-slate-900 placeholder:text-slate-400"
                    placeholder="성함 또는 기업명을 입력해주세요"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-slate-500">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border-b border-slate-900/20 py-4 focus:border-blue-600 outline-none transition-colors text-slate-900 placeholder:text-slate-400"
                    placeholder="회신받으실 이메일을 입력해주세요"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-slate-500">Message</label>
                  <textarea
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border-b border-slate-900/20 py-4 focus:border-blue-600 outline-none transition-colors text-slate-900 placeholder:text-slate-400 resize-none"
                    placeholder="문의하실 내용을 상세히 적어주시면 큰 도움이 됩니다. (현황, 고민, 목표 등)"
                  ></textarea>
                </div>
                <motion.button
                  disabled={formStatus === 'sending'}
                  whileHover={{ y: -3, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.25)" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className={`w-full py-5 font-bold tracking-widest uppercase transition-all transform active:scale-[0.98] ${formStatus === 'success' ? 'bg-green-600 text-white' :
                    formStatus === 'error' ? 'bg-red-600 text-white' :
                      'bg-slate-900 text-white hover:bg-blue-700'
                    }`}
                >
                  {formStatus === 'sending' ? 'Sending...' :
                    formStatus === 'success' ? 'Inquiry Sent Successfully!' :
                      formStatus === 'error' ? 'Failed to Send. Try again?' :
                        'Send Inquiry'}
                </motion.button>
                {formStatus === 'success' && (
                  <p className="text-[10px] text-green-600 mt-4 text-center font-bold tracking-widest animate-pulse">
                    문의가 정상적으로 접수되었습니다! 곧 연락드리겠습니다!
                  </p>
                )}
                {formStatus === 'error' && formError && (
                  <p className="text-[10px] text-red-600 mt-4 text-center font-bold tracking-widest">
                    {formError}
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-900/[0.06] bg-white/70 relative z-10">
        <motion.div
          className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ x: 3 }}
          >
            <div className="w-5 h-5 border border-blue-600 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-blue-600" />
            </div>
            <span className="text-[10px] font-black tracking-[0.5em] text-slate-900 uppercase">CERT LAB</span>
          </motion.div>

          <motion.div
            className="flex flex-col items-center md:items-end gap-2 text-center md:text-right"
            whileHover={{ x: -3 }}
          >
            <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
              © 2025 CERT Security Lab. All Rights Reserved.
            </p>
            <p className="text-[9px] font-medium tracking-[0.2em] text-slate-400 uppercase">
              Practical Security Architecture & Engineering · Based in Seoul
            </p>
            <div className="flex items-center gap-6 mt-4">
              <a href="mailto:gimjonghwan319@gmail.com" className="text-[10px] font-bold tracking-widest uppercase text-slate-500 hover:text-blue-600 transition-colors">Email</a>
              <a href="https://www.youtube.com/@certlab_SecuAI" target="_blank" className="text-[10px] font-bold tracking-widest uppercase text-slate-500 hover:text-red-600 transition-colors">YouTube</a>
              <a href="#services" className="text-[10px] font-bold tracking-widest uppercase text-slate-500 hover:text-blue-600 transition-colors">Services</a>
            </div>
          </motion.div>
        </motion.div>
      </footer>
    </div>
  );
};

export default App;