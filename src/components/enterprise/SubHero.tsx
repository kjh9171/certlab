import { ChevronRight } from 'lucide-react';
import { trustItems } from '../../data/consultingContent';

export function SubHero() {
  return (
    <section
      id="service"
      aria-labelledby="hero-title"
      className="border-b border-slate-200 bg-white pt-[136px] pb-20 lg:pt-[168px] lg:pb-28"
    >
      <div className="shell">
        <nav aria-label="브레드크럼">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] text-slate-500">
            <li>
              <a
                href="#top"
                className="transition-colors duration-200 hover:text-slate-900"
              >
                홈
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={12} strokeWidth={1.5} />
            </li>
            <li>
              <a
                href="#service"
                className="transition-colors duration-200 hover:text-slate-900"
              >
                서비스
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={12} strokeWidth={1.5} />
            </li>
            <li aria-current="page" className="font-medium text-slate-900">
              보안 컨설팅
            </li>
          </ol>
        </nav>

        <p className="label-en mt-12 lg:mt-16">Security Consulting Service</p>

        <h1
          id="hero-title"
          className="headline mt-5 max-w-[900px] text-[clamp(2.1rem,4.4vw,3.4rem)] text-slate-900"
        >
          인증 취득을 넘어,
          <br className="hidden sm:block" /> 지속 가능한 보안 운영 체계를 설계합니다.
        </h1>

        <p className="body-copy mt-7 max-w-[720px]">
          CertLab은 ISMS-P·ISO 27001 인증 컨설팅, 기술적 취약점 진단, 구독형 vCISO
          자문, 개인정보·수탁사 대응을 하나의 체계로 제공합니다. 문서로만 남는 보안이
          아니라, 현장에서 작동하는 관리체계를 구축합니다.
        </p>

        <div className="mt-14 grid divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-16">
          {trustItems.map((item) => (
            <div
              key={item.label}
              className="py-6 sm:px-7 sm:py-7 sm:first:pl-0 sm:last:pr-0"
            >
              <p className="label-en text-[10px] text-slate-500">{item.label}</p>
              <p className="mt-2 text-[15px] font-semibold tracking-[-0.01em] text-slate-900">
                {item.title}
              </p>
              <p className="mt-1 text-[13px] leading-6 text-slate-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
