import { processSteps } from '../../data/consultingContent';
import { SectionIntro } from './SectionIntro';

export function EngagementProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="border-b border-slate-200 bg-surface py-24 lg:py-32"
    >
      <div className="shell">
        <SectionIntro
          eyebrow="Engagement Process"
          titleId="process-title"
          title="진단에서 사후관리까지, 단계별로 검증합니다"
          description="각 단계의 산출물을 확인한 뒤 다음 단계로 진행합니다. 진행 상황은 담당 컨설턴트가 직접 공유합니다."
        />

        <div className="relative mt-12 lg:mt-16">
          <div
            className="absolute inset-x-0 top-[18px] hidden h-px bg-slate-300 lg:block"
            aria-hidden="true"
          />

          <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.step} className="flex flex-col">
                <div className="relative z-10 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center border border-brand bg-surface font-mono text-[11px] font-semibold text-brand">
                    {step.step.replace('Step ', '')}
                  </span>
                  <span className="label-en text-[10px]">{step.label}</span>
                </div>

                <div className="mt-5 flex flex-1 flex-col border border-slate-200 bg-white p-6">
                  <h3 className="text-[16px] font-bold tracking-[-0.02em] text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[13px] leading-6 text-slate-600">
                    {step.description}
                  </p>
                  <p className="mt-5 border-t border-slate-100 pt-4 text-[11px] leading-5 text-slate-500">
                    <span className="font-semibold text-slate-700">산출물</span> ·{' '}
                    {step.output}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
