interface ContactSectionProps {
  onOpenContact: () => void;
}

export function ContactSection({ onOpenContact }: ContactSectionProps) {
  return (
    <section id="contact" className="border-t border-line py-24 md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="mono-label">// 05 — CONTACT</p>
          <h2 className="section-title mt-5 max-w-[760px]">
            지금 필요한 건 더 많은 도구가 아니라, 운영 책임자입니다.
          </h2>
        </div>

        <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
          <p className="body-copy text-[15px]">
            규모에 맞는 패키지가 고민되면 무료 간이 진단으로 시작하세요. 현재
            자산·권한·취약점·로그 상태를 확인하고 우선순위를 정리해 드립니다.
          </p>
          <button type="button" onClick={onOpenContact} className="btn-solid mt-7">
            무료 간이 보안 진단 신청
            <span aria-hidden="true">→</span>
          </button>
          <p className="mono-label mt-4 text-[9px] text-dim">
            NO COMMITMENT · NDA FIRST · 24H RESPONSE
          </p>
        </div>
      </div>
    </section>
  );
}
