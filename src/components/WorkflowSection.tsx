import { vcisoContent } from '../data/vcisoContent';

export function WorkflowSection() {
  const { workflowSteps } = vcisoContent;

  return (
    <section id="workflow" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">// 05 — WORKFLOW</p>
            <h2 className="section-title mt-5">월간 표준 운영 사이클</h2>
          </div>
          <p className="mono-label text-dim">1 CYCLE = 4 WEEKS</p>
        </div>

        <p className="body-copy mt-5 max-w-[620px] text-[15px]">
          매월 같은 순서로 점검하고, 같은 형식으로 보고합니다. 반복 가능한 운영
          리듬이 있어야 실사와 인증에서 증적이 남습니다.
        </p>

        <div className="mt-14 grid border-t border-line md:grid-cols-4">
          {workflowSteps.map((step, index) => (
            <article
              key={step.week}
              className={`border-b border-line py-7 md:border-b-0 ${
                index > 0 ? 'md:border-l md:border-line md:pl-6' : ''
              } ${index < workflowSteps.length - 1 ? 'md:pr-6' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.12em] text-accent">
                  {step.week}
                </span>
                <span className="mono-index text-[10px]">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-6 text-[16px] font-semibold leading-6 tracking-[-0.01em]">
                {step.title}
              </h3>
              <p className="mt-3 text-[12px] leading-6 text-dim">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
