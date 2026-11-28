interface ReleaseHeroProps {
  version: string;
  codename?: string;
  date: string;
  description?: string;
}

export default function ReleaseHero({
  version,
  codename,
  date,
  description,
}: ReleaseHeroProps) {
  return (
    <div className="mt-6">
      <h1 className="text-5xl font-medium leading-[1.05] tracking-[-0.035em]">
        Xinux {version}
        {codename && (
          <span className="text-brand-400"> ({codename})</span>
        )}
      </h1>
      <p className="mt-3 font-mono text-sm text-(--subtle)">{date}</p>
      {description && (
        <p className="mt-4 leading-[1.7] text-(--muted)">{description}</p>
      )}
    </div>
  );
}
