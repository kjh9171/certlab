interface SectionIntroProps {
  eyebrow: string;
  title: string;
  titleId: string;
  description?: string;
}

export function SectionIntro({ eyebrow, title, titleId, description }: SectionIntroProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <p className="label-en">{eyebrow}</p>
        <h2
          id={titleId}
          className="headline mt-4 text-[clamp(1.7rem,3vw,2.4rem)] text-slate-900"
        >
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-[420px] text-[14px] leading-7 text-slate-600 lg:col-span-5 lg:justify-self-end">
          {description}
        </p>
      ) : null}
    </div>
  );
}
