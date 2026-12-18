import type { Release } from "@/data/releases";
import { Cells } from "@/components/Page";
import { ArrowRightIcon } from "nextra/icons";
import LocaleAnchor from "./LocaleAnchor";

function ReleaseCardGrid({ releases }: { releases: Release[] }) {
  const [featured, ...rest] = [...releases].sort(
    (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
  );
  if (!featured) return null;

  return (
    <Cells className="md:grid-cols-2">
      <LocaleAnchor
        href={featured.href}
        className="group p-2 md:col-span-2 md:flex"
      >
        <div className="basis-1/2 md:pr-2">
          <div className="hatch flex min-h-55 w-full items-center justify-center rounded-lg border border-(--line)">
            <span className="text-6xl leading-none font-medium tracking-tighter sm:text-7xl">
              {featured.codename}
            </span>
          </div>
        </div>

        <div className="flex basis-1/2 flex-col justify-center gap-3 p-6 sm:p-10">
          <span className="font-mono text-[12.5px] text-(--subtle)">
            Oxirgi reliz
          </span>
          <h2 className="text-5xl leading-[1.05] font-medium tracking-[-0.035em]">
            Xinux {featured.version}
          </h2>
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-sm text-(--subtle)">{featured.date}</p>
            <ArrowRightIcon className="mt-2 size-4.5 text-(--subtle) transition-transform group-hover:translate-x-1 group-hover:text-(--fg)" />
          </div>
        </div>
      </LocaleAnchor>

      {rest.map((r) => (
        <LocaleAnchor
          key={r.version}
          href={r.href}
          className="group flex flex-col gap-4 p-2 pb-6"
        >
          <div className="hatch flex h-full min-h-55 items-center justify-center rounded-lg border border-(--line)">
            <span className="text-5xl leading-none font-medium tracking-tighter">
              {r.codename}
            </span>
          </div>
          <div className="flex justify-between gap-4 px-4 sm:px-8">
            <span className="text-2xl font-medium tracking-tight">
              Xinux {r.version}
            </span>
            <div className="flex gap-4">
              <span className="font-mono text-sm text-(--subtle)">
                {r.date}
              </span>
              <ArrowRightIcon className="size-4.5 text-(--subtle) transition-transform group-hover:translate-x-1 group-hover:text-(--fg)" />
            </div>
          </div>
        </LocaleAnchor>
      ))}
    </Cells>
  );
}

export default ReleaseCardGrid;
