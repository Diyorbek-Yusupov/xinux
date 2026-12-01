interface ReleaseCardProps {
  codename: string;
  large?: boolean;
}

function ReleaseCard({ codename, large = false }: ReleaseCardProps) {
  return (
    <div className="hatch flex h-full min-h-55 items-center justify-center rounded-lg border border-(--line)">
      <span
        className={`leading-none font-medium tracking-tighter ${large ? "text-6xl sm:text-7xl" : "text-5xl"}`}
      >
        {codename}
      </span>
    </div>
  );
}

export default ReleaseCard;
