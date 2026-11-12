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
  RefreshCw,
  Radar,
  Code2,
  Workflow
} from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [formStatus, setFormStatus] = useState('idle');
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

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

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } }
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
      setFormData({ name: '', email: '', message: '' });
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

  const serviceLines = [
    {
      id: '01',
      icon: Target,
      tag: 'SECURITY STRATEGY & ARCHITECTURE',
      title: '보안 전략 파트너십',
      desc: '단발성 자문을 넘어, 비즈니스 목표와 연계된 보안 아키텍처를 설계합니다. 대형 펌의 방법론을 1인 기업의 실행력으로 전달합니다.',
      outcomes: [
        '전사 보안 로드맵 (3~5개년) 수립',
        '리스크 기반 투자 우선순위화',
        'CISO 대행 / 자문위원 역량 제공',
        '이사회 보고용 보안 거버넌스 체계 구축'
      ],
      cta: '전략 자문 신청'
    },
    {
      id: '02',
      icon: Radar,
      tag: 'ATTACK SURFACE MAPPING & VALIDATION',
      title: '실전 검증형 진단 · 모의해킹',
      desc: '컴플라이언스 체크리스트가 아닌, 공격자 관점의 실질적 취약점을 찾습니다. CERT 사고대응 노하우가 녹아 있는 검증 방법론을 적용합니다.',
      outcomes: [
        '인프라·애플리케이션·클라우드 전계층 진단',
        '레드팀/퍼플팀 연계 실전 시나리오 수행',
        '심사관 관점의 사전 대응 리포트 제공',
        '재진단 포함 패키지 (Fix 검증)'
      ],
      cta: '진단 범위 상담'
    },
    {
      id: '03',
      icon: Award,
      tag: 'COMPLIANCE AS A SERVICE (CaaS)',
      title: '인증·컴플라이언스 내재화',
      desc: '인증 획득을 넘어, 조직이 스스로 유지·운영할 수 있는 체계를 만듭니다. 자동화 도구로 운영 공수를 실질적으로 절감합니다.',
      outcomes: [
        'ISMS-P / ISO 27001 / PIMS / CSAP 전주기 지원',
        '증적 자동 수집·관리 플랫폼 (SyncCert) 제공',
        '내부 심사원 양성 및 운영 가이드 전수',
        '사후 관리 포함 패키지 운영'
      ],
      cta: '인증 로드맵 요청'
    },
    {
      id: '04',
      icon: Code2,
      tag: 'SECURITY TOOLING & AUTOMATION STUDIO',
      title: '맞춤형 보안 솔루션 팩토리',
      desc: '범용 솔루션 도입의 한계를, 고객 환경에 최적화된 자동화 도구로 돌파합니다. 직접 개발·운영하는 코드 레벨 보안 엔지니어링을 제공합니다.',
      outcomes: [
        'Audit PMS: 전사 점검 프로세스 자동화',
        'Intellex Black: 위협 인텔리전스 엔진',
        '실시간 관제 대시보드 / SOAR 연계',
        'DevSecOps 파이프라인 내재화 지원'
      ],
      cta: 'PoC 데모 신청'
    },
    {
      id: '05',
      icon: Users,
      tag: 'SECURITY CHAMPIONS PROGRAM',
      title: '보안 역량 내재화 프로그램',
      desc: '일회성 교육이 아닌, 조직 내 보안 챔피언을 양성해 문화를 바꿉니다. 실무 중심 워크숍과 지속적 코칭으로 행동 변화를 만듭니다.',
      outcomes: [
        '역할별 맞춤 커리큘럼 (개발/운영/관리)',
        '시큐어 코딩·위협모델링 실습 중심 교육',
        '분기별 테이블톱 엑서사이즈 진행',
        '내부 강사 양성 (Train the Trainer)'
      ],
      cta: '교육 프로그램 소개서'
    },
    {
      id: '06',
      icon: GitBranch,
      tag: 'SECURE BY DESIGN ENGINEERING',
      title: '개발사·SaaS 전용 임베디드 보안',
      desc: '제품 출시 속도를 늦추지 않으면서, 설계 단계부터 보안을 심는 시큐어 바이 디자인을 구현합니다. 투자 유치·엔터프라이즈 세일즈를 위한 보안 준비도를 확보합니다.',
      outcomes: [
        'SOC 2 / ISO 27001 사전 준비 지원',
        'SBOM·공급망 보안 체계 구축',
        '보안 백서·펜테스트 리포트 대행',
        '고객사 보안 설문지(SAQ) 대응 자동화'
      ],
      cta: '스타트업 패키지 보기'
    }
  ];

  const differentiators = [
    {
      icon: Zap,
      title: 'Methodology',
      desc: '대형 컨설팅 펌에서 검증된 방법론·템플릿·체크리스트를 그대로 가져옵니다. 품질의 기준을 낮추지 않고, 규모에 맞게 압축해 적용합니다.',
      note: 'Big 4 방법론 · 축소 적용'
    },
    {
      icon: Target,
      title: 'Agility',
      desc: '의사결정 1일, 착수 3일, 중간 보고 주 1회. 복잡한 의사결정 라인 없이 단일 책임자가 끝까지 전담합니다.',
      note: '의사결정 1일 · 착수 3일'
    },
    {
      icon: CheckCircle2,
      title: 'Ownership',
      desc: '제안서 작성부터 납품, 사후 관리까지 대표가 직접 책임집니다. 하도급도, 주니어 위임도 없습니다.',
      note: '시니어 전담 · 단일 책임'
    },
    {
      icon: RefreshCw,
      title: 'Knowledge Transfer',
      desc: '프로젝트 종료는 고객 조직의 자산화입니다. 산출물뿐 아니라 노하우와 자동화 스크립트까지 완전히 이관합니다.',
      note: '산출물 + 코드 + 노하우 이관'
    }
  ];

  const targetSegments = [
    {
      segment: '스타트업 · 중소기업',
      pain: '전담 보안 인력이 없고, 예산은 한정적이며, 인증 압박은 커집니다.',
      solution: 'CISO 없이도 CISO급 보안 체계를 구축할 수 있도록 처음부터 설계해드립니다.',
      keyword: '가성비 · 속도 · 내재화',
      package: '스타트업 보안 스타터 팩'
    },
    {
      segment: '중견기업 · 엔터프라이즈',
      pain: '컴플라이언스 운영 부담, 레거시 보안, 조직 사일로가 누적됩니다.',
      solution: '자동화로 운영 공수를 줄이고, 각 조직이 본업에 집중할 환경을 만듭니다.',
      keyword: '자동화 · 거버넌스 · 효율화',
      package: '엔터프라이즈 CaaS 패키지'
    },
    {
      segment: '공공 · 금융 · 규제 산업',
      pain: '엄격한 심사 기준, 방대한 문서화, 검증된 실적 요구가 동시에 존재합니다.',
      solution: '심사관 관점에서 선제적으로 대응 체계를 구축해 인증 통과를 지원합니다.',
      keyword: '컴플라이언스 · 검증 · 신뢰도',
      package: '공공·금융 전담 트랙'
    },
    {
      segment: '개발사 · SaaS · 핀테크',
      pain: 'DevSecOps 도입이 어렵고, 고객사 보안 요구는 늘며, 투자 유치도 필요합니다.',
      solution: '코드 레벨부터 시큐어 바이 디자인을 적용해 세일즈와 투자를 가속화합니다.',
      keyword: '제품보안 · 세일즈지원 · 투자대비',
      package: '프로덕트 시큐리티 패키지'
    }
  ];

  const portfolioProjects = [
    { name: 'SyncCert', desc: 'ISMS-P 인증 관리와 대응 업무를 자동화하는 SaaS 플랫폼. 증적 수집부터 심사 대응까지 한 흐름으로 연결합니다.', tags: ['SaaS', 'Compliance', '증적 자동화'] },
    { name: 'Audit PMS', desc: '전사 점검 프로세스를 표준화하고 추적하는 워크플로우 시스템. 다중 조직·다중 프로젝트를 한 화면에서 관리합니다.', tags: ['Workflow', 'Reporting', 'Multi-tenant'] },
    { name: 'Intellex Black', desc: '독자 개발한 위협 인텔리전스 엔진. 수집·상관분석·관제를 하나의 파이프라인으로 묶습니다.', tags: ['Threat Intel', 'SOAR', 'Real-time'] },
    { name: 'AI OWASP Top 10', desc: 'LLM·AI 모델의 보안 취약점을 진단하고 대응 가이드를 제공하는 레드팀 방법론 문서.', tags: ['AI Security', 'LLM', 'Red Teaming'] }
  ];

  const insightsCategories = [
    { label: '전략 · 거버넌스', icon: BarChart2, desc: 'CISO 관점의 보안 로드맵, 투자 우선순위, 이사회 보고 체계' },
    { label: '기술 · 엔지니어링', icon: Terminal, desc: '인프라·클라우드·애플리케이션 보안 아키텍처와 구현 노트' },
    { label: '운영 · 자동화', icon: Cpu, desc: '점검·관제·대응 프로세스를 코드로 자동화한 사례' },
    { label: '교육 · 역량강화', icon: BookOpen, desc: '시큐어 코딩, 위협모델링, 테이블톱 훈련 커리큘럼' },
    { label: '컴플라이언스 · 인증', icon: FileText, desc: 'ISMS-P, ISO 27001, SOC 2 심사 대응 실무 가이드' }
  ];

  const navItems = [
    { label: 'Approach', href: '#approach' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Insights', href: '#insights' }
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
                    16년 경력의 보안 아키텍처 전문가.
                  </h3>
                </header>

                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <h4 className="font-mono text-xs font-medium text-muted uppercase tracking-wider mb-4">Key Career Highlights</h4>
                      <ul className="space-y-3 text-sm text-muted leading-relaxed">
                        {[
                          '정부 기관 CERT 팀 — 실전 침해 사고 대응 및 분석',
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
                        {['AWS', 'NCP', 'Splunk', 'ELK', 'Python', 'React', 'Docker', 'Kubernetes'].map((tech) => (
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
              Start Project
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
                Start Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ───────── Hero ───────── */}
      <section className="relative pt-40 md:pt-48 pb-28 md:pb-36 overflow-hidden z-10">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none grid-bg" />

        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="w-10 h-px bg-accent" />
            <span className="font-mono text-[11px] font-medium tracking-[0.3em] uppercase text-accent">
              Security Architecture & Engineering
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-[88px] font-bold text-text mb-10 tracking-tight leading-[1.02] max-w-5xl"
          >
            불확실한 보안을
            <br />
            <span className="text-gradient">확신으로 설계하다.</span>
          </motion.h1>

          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-end">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg md:text-xl text-muted font-light leading-relaxed max-w-xl"
            >
              단순한 점검을 넘어 비즈니스의 지속 가능성을 보장합니다.
              <br className="hidden md:block" />
              실전 CERT 노하우와 엔지니어링 기술력이 결합된
              <br className="hidden md:block" />
              차세대 보안 파트너,{' '}
              <span className="text-text font-medium">CERT Security Lab</span>입니다.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="btn-primary inline-flex items-center gap-3 px-7 py-4 rounded text-sm"
              >
                Security Assessment
                <ArrowRight size={16} />
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="btn-ghost inline-flex items-center gap-3 px-7 py-4 rounded text-sm"
              >
                View Services
              </motion.a>
            </motion.div>
          </div>

          {/* Hero visual strip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-3"
          >
            {[
              { icon: Shield, label: 'CERT Response', value: 'Real-world' },
              { icon: Layers, label: 'Architecture', value: 'End-to-end' },
              { icon: Workflow, label: 'Automation', value: 'Code-level' },
              { icon: Globe, label: 'Compliance', value: 'Audit-ready' }
            ].map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -4 }}
                className="card card-hover rounded-xl p-5 flex items-center gap-4"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 border border-accent/20">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-widest text-muted uppercase">{item.label}</div>
                  <div className="font-display text-sm font-semibold text-text mt-0.5">{item.value}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ───────── Approach / Differentiators ───────── */}
      <section id="approach" className="py-28 md:py-36 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20 max-w-3xl"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
              // 01 — Why CERT LAB
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-text tracking-tight leading-[1.05]">
              대형 펌의 방법론,
              <br />
              <span className="text-gradient-accent">1인 기업의 실행력.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-2 gap-4"
          >
            {differentiators.map((diff, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group relative card card-hover rounded-2xl p-8 overflow-hidden"
              >
                <div className="absolute top-0 right-0 font-display text-[120px] font-bold text-white/[0.03] leading-none select-none pointer-events-none">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="relative flex items-start gap-5">
                  <div className="shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/10 border border-accent/25 group-hover:bg-accent group-hover:border-accent transition-colors">
                    <diff.icon className="w-6 h-6 text-accent group-hover:text-bg transition-colors" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase">Pillar 0{idx + 1}</span>
                    </div>
                    <h4 className="font-display text-2xl font-bold text-text mb-3 tracking-tight">{diff.title}</h4>
                    <p className="text-muted font-light leading-relaxed text-sm mb-5">{diff.desc}</p>
                    <div className="inline-flex items-center gap-2 font-mono text-[10px] font-medium text-accent tracking-wider uppercase border border-accent/30 rounded-full px-3 py-1.5 bg-accent/5">
                      {diff.note}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section id="services" className="py-28 md:py-36 relative z-10 border-y border-white/8 bg-surface/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20 max-w-3xl"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
              // 02 — Service Lines
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-text tracking-tight leading-[1.05]">
              전략부터 실행, 내재화까지
              <br />
              <span className="text-gradient-accent">통합 보안 딜리버리.</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {serviceLines.map((svc, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="group card card-hover rounded-2xl p-7 md:p-9 grid md:grid-cols-[64px_1fr_auto] gap-6 md:gap-8 items-start"
              >
                <div className="flex items-start justify-center md:justify-end pt-1">
                  <span className="font-display text-3xl md:text-4xl font-bold text-white/15 group-hover:text-accent/60 transition-colors">
                    {svc.id}
                  </span>
                </div>

                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 border border-accent/20">
                      <svc.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-widest text-accent uppercase block mb-1">
                        {svc.tag}
                      </span>
                      <h4 className="font-display text-xl md:text-2xl font-bold text-text tracking-tight leading-tight group-hover:text-accent transition-colors">
                        {svc.title}
                      </h4>
                    </div>
                  </div>
                  <p className="text-muted text-base leading-relaxed font-light max-w-3xl">{svc.desc}</p>

                  <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 pt-4 border-t border-white/8">
                    {svc.outcomes.map((outcome, oi) => (
                      <div key={oi} className="flex items-center gap-3 text-sm text-muted group-hover:text-text transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                        <span className="font-light">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-end justify-start md:justify-end pt-2">
                  <motion.a
                    href="#contact"
                    whileHover={{ x: 4 }}
                    className="group flex items-center gap-2 font-mono text-[10px] font-medium tracking-widest uppercase text-muted hover:text-accent transition-colors"
                  >
                    {svc.cta} <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Target Segments ───────── */}
      <section className="py-28 md:py-36 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20 max-w-3xl"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
              // 03 — Target Clients
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-text tracking-tight leading-[1.05]">
              당신의 상황에 맞춘
              <br />
              <span className="text-gradient-accent">전용 패키지.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-2 gap-4"
          >
            {targetSegments.map((seg, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group card card-hover rounded-2xl p-7 relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-accent-2 opacity-60 group-hover:opacity-100 transition-opacity" />
                <div className="pl-3">
                  <div className="flex items-center justify-between mb-5">
                    <h4 className="font-display text-xl font-bold text-text">{seg.segment}</h4>
                    <span className="font-mono text-[9px] tracking-widest uppercase text-accent border border-accent/30 rounded-full px-2.5 py-1 bg-accent/5">
                      Track 0{idx + 1}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-5">
                    <div className="rounded-xl bg-white/[0.02] border border-white/8 p-4">
                      <span className="font-mono text-[9px] tracking-widest uppercase text-muted block mb-2">Pain Point</span>
                      <p className="text-muted font-light text-sm leading-relaxed">{seg.pain}</p>
                    </div>
                    <div className="rounded-xl bg-accent/5 border border-accent/20 p-4">
                      <span className="font-mono text-[9px] tracking-widest uppercase text-accent block mb-2">Our Solution</span>
                      <p className="text-text font-medium text-sm leading-relaxed">{seg.solution}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {seg.keyword.split('·').map((k) => (
                      <span key={k} className="font-mono text-[9px] tracking-widest uppercase text-muted border border-white/10 rounded px-2 py-1">
                        {k.trim()}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/8 flex items-center justify-between">
                    <span className="font-mono text-[9px] tracking-widest uppercase text-muted">Recommended</span>
                    <motion.a
                      href="#contact"
                      whileHover={{ x: 3 }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-text hover:text-accent transition-colors"
                    >
                      {seg.package} <ChevronRight size={14} />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ───────── Projects ───────── */}
      <section id="projects" className="py-28 md:py-36 relative z-10 border-y border-white/8 bg-surface/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20 max-w-3xl"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
              // 04 — Projects
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-text tracking-tight leading-[1.05]">
              직접 개발·운영하는
              <br />
              <span className="text-gradient-accent">보안 프로덕트.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="border border-white/8 rounded-2xl overflow-hidden divide-y divide-white/8"
          >
            {portfolioProjects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group relative grid md:grid-cols-[80px_1fr_auto] gap-6 items-center p-7 md:p-8 hover:bg-white/[0.03] transition-colors"
              >
                <div className="font-display text-4xl font-bold text-white/10 group-hover:text-accent/40 transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-display text-xl font-bold text-text group-hover:text-accent transition-colors">
                      {project.name}
                    </h4>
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
          </motion.div>
        </div>
      </section>

      {/* ───────── Insights ───────── */}
      <section id="insights" className="py-28 md:py-36 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20 max-w-3xl"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-5 block">
              // 05 — Insights
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-text tracking-tight leading-[1.05]">
              현장에서 검증된 지식만
              <br />
              <span className="text-gradient-accent">공유합니다.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-14"
          >
            {insightsCategories.map((cat, idx) => (
              <motion.a
                key={idx}
                href="#"
                variants={fadeUp}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group card card-hover rounded-2xl p-5 text-left flex flex-col"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 mb-4 group-hover:bg-accent group-hover:border-accent transition-colors">
                  <cat.icon className="w-5 h-5 text-accent group-hover:text-bg transition-colors" />
                </div>
                <div className="font-display text-sm font-bold text-text mb-2 group-hover:text-accent transition-colors">
                  {cat.label}
                </div>
                <p className="text-muted font-light text-xs leading-relaxed flex-1">
                  {cat.desc}
                </p>
                <div className="mt-4 font-mono text-[9px] tracking-widest uppercase text-accent/70 group-hover:text-accent transition-colors">
                  Explore →
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.a
              href="https://www.youtube.com/@certlab_SecuAI"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="inline-flex items-center gap-3 px-7 py-4 border border-red-500/40 hover:border-red-500 text-red-400 hover:text-red-300 font-mono text-[11px] font-medium tracking-widest uppercase transition-all rounded bg-red-500/5 hover:bg-red-500/10"
            >
              <Youtube size={16} /> View YouTube Channel
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ───────── Architect ───────── */}
      <section className="py-28 md:py-36 relative overflow-hidden z-10 border-y border-white/8 bg-surface/40">
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-start gap-16 md:gap-24">
            <div className="w-full md:w-1/2">
              <motion.span
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-6 block"
              >
                // The Architect
              </motion.span>
              <motion.h3
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display text-4xl md:text-5xl font-bold text-text leading-tight tracking-tight mb-8"
              >
                컨설팅과 제품,
                <br />
                <span className="text-gradient-accent">그 사이의 간극을 메웁니다.</span>
              </motion.h3>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="space-y-5 text-base text-muted font-light leading-relaxed tracking-tight"
              >
                <p>
                  많은 기업들이 보안 인증을 받았음에도 실제 사고가 발생했을 때 대응하지 못하는 현실을 목격했습니다.
                  저는 정부 기관 CERT 팀에서의{' '}
                  <span className="text-text font-medium">실전 침해 사고 대응 경험</span>을 바탕으로,
                  서류상의 보안이 아닌 실제 공격을 막아낼 수 있는 아키텍처를 구축합니다.
                </p>
                <p>
                  또한 엔지니어링 역량을 통해 보안 프로세스를 자동화함으로써{' '}
                  <span className="text-text underline underline-offset-8 decoration-accent">비즈니스 리소스를 효율적으로 보호</span>
                  합니다.
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-wrap gap-6 mt-8"
              >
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
              </motion.div>
            </div>

            <motion.div
              className="w-full md:w-1/2 grid grid-cols-2 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
            >
              {[
                { icon: Terminal, label: 'Infrastructure' },
                { icon: Lock, label: 'Governance' },
                { icon: Cpu, label: 'Automation' },
                { icon: Globe, label: 'Compliance' }
              ].map((box, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 300, damping: 25 }}
                  whileHover={{ y: -6 }}
                  className="card card-hover aspect-square flex flex-col items-center justify-center p-6 rounded-2xl group"
                >
                  <motion.div
                    whileHover={{ scale: 1.12 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-accent/10 border border-accent/20"
                  >
                    <box.icon className="w-6 h-6 text-accent" />
                  </motion.div>
                  <span className="font-mono text-[10px] font-medium tracking-wider uppercase text-muted group-hover:text-accent transition-colors">
                    {box.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── Contact ───────── */}
      <section id="contact" className="py-28 md:py-36 relative z-10">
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
                // 06 — Contact
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-bold text-text tracking-tight leading-[1.02] mb-8">
                <span className="text-gradient">Let's Secure</span>
                <br />
                Future.
              </h2>
              <p className="text-lg text-muted font-light tracking-tight leading-relaxed mb-12">
                비즈니스 규모에 맞는 최적화된 보안 설계가 필요하신가요?
                <br />
                지금 바로 전문가와 대화를 시작하세요.
              </p>

              <div className="space-y-3 mb-10">
                <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase block mb-3">Direct Contact</span>
                <motion.a
                  href="mailto:gimjonghwan319@gmail.com"
                  whileHover={{ x: 4 }}
                  className="group inline-flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-text hover:text-accent transition-colors border-b border-white/15 pb-2"
                >
                  gimjonghwan319@gmail.com
                  <Mail className="group-hover:text-accent transition-transform group-hover:translate-x-1" size={20} />
                </motion.a>
              </div>

              <div className="space-y-3">
                {[
                  { title: '대표 직접 수행', desc: '제안부터 납품까지 단일 책임자' },
                  { title: '빠른 착수', desc: '의사결정 1일, 착수 3일 이내' },
                  { title: '완전한 이관', desc: '산출물·노하우·자동화 코드 100% 이전' }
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
              <form className="space-y-7 relative z-10" onSubmit={handleSubmit}>
                <div>
                  <h3 className="font-display text-2xl font-bold text-text mb-2">Start Your Security Assessment</h3>
                  <p className="text-muted font-light text-sm">간단한 정보를 남겨주시면 24시간 내 회신드립니다.</p>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-[10px] tracking-widest uppercase text-muted">Name / Organization</label>
                  <input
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
                  <label className="font-mono text-[10px] tracking-widest uppercase text-muted">Email Address</label>
                  <input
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
                  <label className="font-mono text-[10px] tracking-widest uppercase text-muted">Message</label>
                  <textarea
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="input-dark w-full rounded-lg px-4 py-3.5 text-sm resize-none"
                    placeholder="문의하실 내용을 상세히 적어주시면 큰 도움이 됩니다. (현황, 고민, 목표 등)"
                  />
                </div>

                <motion.button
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
              © 2025 CERT Security Lab. All Rights Reserved.
            </p>
            <p className="font-mono text-[9px] tracking-[0.2em] text-dim uppercase">
              Practical Security Architecture & Engineering · Based in Seoul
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