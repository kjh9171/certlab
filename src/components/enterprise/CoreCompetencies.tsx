import { competencies } from '../../data/consultingContent';
import { SectionIntro } from './SectionIntro';

export function CoreCompetencies() {
  return (
    <section
      id="competencies"
      aria-labelledby="competencies-title"
      className="border-b border-slate-200 bg-surface py-24 lg:py-32"
    >
      <div className="shell">
        <SectionIntro
          eyebrow="Core Competencies"
          titleId="competencies-title"
          title="선언이 아닌, 산출물로 증명하는 보안"
          description="진단부터 인증, 운영까지. 각 단계의 기준과 결과물을 명확히 정의해 통제 가능한 보안을 만듭니다."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16">
          {competencies.map((competency) => (
            <article
              key={competency.index}
              className="flex flex-col border border-slate-200 bg-white p-7 lg:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-brand">
                  {competency.index}
                </span>
                <span className="h-px w-12 bg-slate-200" aria-hidden="true" />
              </div>

              <h3 className="mt-6 text-[20px] font-bold tracking-[-0.02em] text-slate-900">
                {competency.title}
              </h3>
              <p className="mt-3 text-[14px] leading-7 text-slate-600">
                {competency.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                {competency.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[14px] leading-6 text-slate-700">
                    <span
                      className="mt-[10px] h-[3px] w-[3px] shrink-0 bg-brand"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
