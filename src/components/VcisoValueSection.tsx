import { vcisoModelRows, vcisoRoles } from '../data/serviceHub';

interface VcisoValueSectionProps {
  onOpenSample: () => void;
  onOpenContact: () => void;
}

export function VcisoValueSection({
  onOpenSample,
  onOpenContact,
}: VcisoValueSectionProps) {
  return (
    <section id="vciso" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">// 01 — vCISO</p>
            <h2 className="section-title mt-5 max-w-[760px]">
              왜 vCISO + AI SecuSuite인가?
            </h2>
          </div>
          <p className="max-w-[300px] font-mono text-[10px] uppercase leading-5 tracking-[0.1em] text-dim">
            EXPERT JUDGMENT
            <br />
            × AI EVIDENCE AUTOMATION
          </p>
        </div>

        <p className="body-copy mt-5 max-w-[680px] text-[15px]">
          채용은 리드타임이 있고, 외주 컨설팅은 산출물 납품과 함께 끝납니다.
          CertLab vCISO는 현직 전문가의 판단과 AI SecuSuite의 증적 자동화를 묶어
          월 단위로 운영 책임을 유지합니다.
        </p>

        <div className="mt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-[17px] font-semibold tracking-[-0.01em]">
              보안팀 채용 vs 외주 컨설팅 vs CertLab vCISO
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">
              ESTIMATED · VAT EXCLUDED
            </p>
          </div>

          <div className="mt-5 overflow-x-auto border border-line">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <caption className="sr-only">
                기존 보안팀 채용, 외주 컨설팅, CertLab vCISO의 비용·기간·산출물 비교
              </caption>
              <thead>
                <tr className="border-b border-line bg-ink">
                  <th
                    scope="col"
                    className="w-[150px] px-4 py-3 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-dim"
                  >
                    비교 기준
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-dim"
                  >
                    기존 보안팀 채용
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-dim"
                  >
                    외주 컨설팅
                  </th>
                  <th
                    scope="col"
                    className="border-l border-line bg-accent/[0.04] px-4 py-3 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-accent"
                  >
                    CertLab vCISO
                  </th>
                </tr>
              </thead>
              <tbody>
                {vcisoModelRows.map((row) => (
                  <tr key={row.criterion} className="border-b border-line last:border-b-0">
                    <th
                      scope="row"
                      className="px-4 py-4 text-left font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted"
                    >
                      {row.criterion}
                    </th>
                    <td className="px-4 py-4 text-[12px] leading-5 text-dim">{row.hire}</td>
                    <td className="px-4 py-4 text-[12px] leading-5 text-dim">
                      {row.consulting}
                    </td>
                    <td className="border-l border-line bg-accent/[0.04] px-4 py-4 text-[12px] leading-5 text-fg">
                      <span>{row.vciso}</span>
                      {row.highlight ? (
                        <span className="ml-2 inline-flex border border-accent/40 bg-accent/5 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-accent align-middle">
                          {row.highlight}
                        </span>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[10px] leading-5 text-dim">
            * 채용·외주 비용은 공개 시장가 기준 추정치이며, 조직 규모와 진단 범위에 따라
            달라집니다. vCISO 요금은 Basic·Pro·Enterprise 패키지 기준입니다.
          </p>
        </div>

        <div className="mt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-[17px] font-semibold tracking-[-0.01em]">
              vCISO가 제공하는 4대 핵심 역할
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">
              AI SECUSUITE CONNECTED
            </p>
          </div>

          <div className="mt-5 grid gap-px border border-line bg-line sm:grid-cols-2">
            {vcisoRoles.map((role) => (
              <article key={role.index} className="flex flex-col bg-ink p-5 md:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-2xl leading-none text-dim">{role.index}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-accent">
                    {role.workspace}
                  </span>
                </div>
                <h4 className="mt-5 text-[15px] font-semibold leading-6 tracking-[-0.01em]">
                  {role.title}
                </h4>
                <p className="mt-2 text-[12px] leading-6 text-muted">{role.description}</p>
                <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                  {role.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex gap-2 text-[11px] leading-5 text-dim"
                    >
                      <span className="text-accent" aria-hidden="true">
                        +
                      </span>
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-14 border border-line bg-ink p-5 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
          <div>
            <p className="mono-label text-[9px]">SAMPLE DELIVERABLE</p>
            <h3 className="mt-2 max-w-[640px] text-[16px] font-semibold leading-6 md:text-[18px]">
              [샘플 보기] AI가 생성한 ISMS-P 운영명세서 &amp; 취약점 조치 리포트
            </h3>
            <p className="mt-2 text-[12px] leading-5 text-dim">
              심사 제출 형식 그대로 구성한 인터랙티브 미리보기입니다. 통제항목·증적·담당·점검일과
              취약점 조치 상태를 확인하세요.
            </p>
          </div>
          <div className="mt-5 flex shrink-0 flex-col gap-2 sm:flex-row md:mt-0">
            <button type="button" onClick={onOpenSample} className="btn-solid">
              샘플 증적 보기
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" onClick={onOpenContact} className="btn-outline">
              vCISO 상담
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
