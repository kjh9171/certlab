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
  Globe
} from 'lucide-react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';

// Kocert: 대표님, 밝고 투명한 라이트 테마로 리뉴얼했습니다! ☀️
const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success, error
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // /api/inquiry 가 돌려주는 오류 코드를 사용자에게 보여줄 문구로 변환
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
    // 스크롤 이벤트 감지하여 네비게이션 스타일 변경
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

      // 워커 라우팅이 없으면 SPA 폴백(index.html)이 돌아옵니다.
      // 그 경우 200이어도 실제로는 전송이 된 것이 아니므로 JSON 여부를 확인합니다.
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

  const solutions = [
    {
      id: "01",
      tag: "REAL-WORLD DEFENSE",
      title: "CERT 기반 실전 컨설팅",
      desc: "정부통합전산센터 운영과 CERT 사고 대응 실무에서 검증된 기술력을 바탕으로, 이론이 아닌 '동작하는 보안 체계'를 설계합니다.",
      items: ["취약점 진단 및 모의해킹", "인프라 보안 아키텍처", "침해사고 대응 체계(IR)"]
    },
    {
      id: "02",
      tag: "STRATEGIC GOVERNANCE",
      title: "인증 및 컴플라이언스",
      desc: "비즈니스 속도를 저해하지 않는 효율적인 인증 로드맵을 제시합니다. ISMS-P 및 ISO 27001/17/18 구축을 엔지니어링 관점에서 지원합니다.",
      items: ["ISMS-P 인증 리드", "글로벌 보안 인증(ISO)", "개인정보 보호 거버넌스"]
    },
    {
      id: "03",
      tag: "ENGINEERING & SAAS",
      title: "보안 자동화 솔루션",
      desc: "자체 개발한 서버진단 하 자동화 보고서 서비스를 통해 보안 관리 및 운영의 휴먼 에러를 제거하고 리소스를 혁신합니다. 코드로 관리되는 보안 인프라를 경험하세요.",
      items: ["Intellex Black (위협 인텔리전스)", "Audit PMS (점검 자동화)", "실시간 보안 관제 대시보드"]
    }
  ];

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
                        {[
                          { name: 'SyncCert', desc: 'ISMS-P 인증 관리 및 대응 자동화 플랫폼' },
                          { name: 'Audit PMS', desc: '전사적 점검 프로세스 자동화 시스템' },
                          { name: 'Intellex Black', desc: '독자적 위협 인텔리전스 및 관제 엔진' },
                          { name: 'AI OWASP Top 10', desc: 'AI 모델 보안 취약점 진단 및 대응 가이드' }
                        ].map(project => (
                          <div key={project.name} className="group">
                            <div className="text-sm font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{project.name}</div>
                            <div className="text-xs text-slate-500 font-light">{project.desc}</div>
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

      {/* Navigation - Bright Glass 적용 */}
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

          <div className="hidden md:flex items-center space-x-12 text-[10px] font-bold tracking-[0.3em] uppercase">
            {['Expertise', 'Solutions'].map((item) => (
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
              Contact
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
              <a href="#expertise" onClick={() => setIsMobileMenuOpen(false)}>Expertise</a>
              <a href="#solutions" onClick={() => setIsMobileMenuOpen(false)}>Solutions</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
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
                <span className="relative z-10">Consulting Inquiry</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="expertise" className="py-24 border-y border-slate-900/[0.06] bg-slate-50/80 relative z-10">
        <motion.div
          className="max-w-7xl mx-auto px-8 grid md:grid-cols-4 gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          {[
            { label: "Experience", val: "CERT 실전 사고대응" },
            { label: "Certification", val: "ISMS-P 대응 및 / ISO 27001 심사원" },
            { label: "Engineering", val: "보안 SaaS 개발" },
            { label: "Strategy", val: "비즈니스 최적화 보안" }
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              transition={{ delay: i * 0.15 }}
              className="space-y-4 border-l border-slate-900/[0.1] pl-6"
            >
              <div className="text-[10px] font-bold tracking-widest text-blue-600 uppercase">0{i + 1} — {item.label}</div>
              <div className="text-lg font-bold text-slate-900 tracking-tight leading-tight group-hover:text-blue-600 transition-colors">{item.val}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-40 relative z-10">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-32"
          >
            <h2 className="text-[10px] font-bold tracking-[0.5em] text-blue-600 uppercase mb-6">Core Methodology</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-600 to-cyan-500">통합 보안 딜리버리</span>.
            </h3>
          </motion.div>

          <div className="space-y-px bg-slate-200/70 border border-slate-900/[0.06]">
            {solutions.map((sol, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="bg-white backdrop-blur-xl p-12 md:p-20 grid md:grid-cols-12 gap-12 hover:bg-blue-50/40 transition-all group border-b border-slate-900/[0.06] last:border-0"
              >
                <div className="md:col-span-1">
                  <span className="text-2xl font-black text-slate-300 group-hover:text-blue-600 transition-colors">{sol.id}</span>
                </div>
                <div className="md:col-span-5 space-y-6">
                  <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase italic">{sol.tag}</span>
                  <h4 className="text-3xl font-bold text-slate-900 tracking-tight leading-tight group-hover:translate-x-2 transition-transform">
                    <span className="group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-blue-600">{sol.title}</span>
                  </h4>
                </div>
                <div className="md:col-span-6 space-y-10">
                  <p className="text-slate-600 text-lg leading-relaxed font-light">
                    {sol.desc}
                  </p>
                  <div className="flex flex-wrap gap-x-8 gap-y-4">
                    {sol.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-[11px] font-bold text-slate-500 tracking-wider uppercase">
                        <motion.div
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                          className="w-1 h-1 bg-blue-600"
                        /> {item}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architect Section */}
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="glass-strong p-10 border border-slate-900/[0.06] relative group"
            >
              <div className="absolute inset-0 bg-blue-100/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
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
                    placeholder="문의하실 내용을 상세히 적어주시면 큰 도움이 됩니다."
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
              Practical Security Architecture & Engineering Based in Seoul
            </p>
          </motion.div>
        </motion.div>
      </footer>
    </div>
  );
};

export default App;
