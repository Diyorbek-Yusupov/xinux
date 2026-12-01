import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "nextra/icons";
import { Cells, HatchRow, PageTitle } from "@/components/Page";
import { releases } from "@/data/releases";
import ReleaseCard from "@/components/ReleaseCard";

export const metadata: Metadata = {
  title: "Relizlar",
  description:
    "Xinux operatsion tizimining barcha relizlari va o'zgarishlar jurnali",
};

export default function ReleasesPage() {
  const [featured, ...rest] = [...releases].sort(
    (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
  );
  if (!featured) return null;

  return (
    <main className="w-full">
      <PageTitle>Reliz eslatmalari</PageTitle>
      <HatchRow />

      <Cells className="group md:grid-cols-2">
        <Link href={featured.href} className="block p-2">
          <ReleaseCard codename={featured.codename} large />
        </Link>
        <Link
          href={featured.href}
          className="flex flex-col justify-center gap-3 p-6 sm:p-10"
        >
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
        </Link>
      </Cells>

      <Cells className="md:grid-cols-2">
        {rest.map((r) => (
          <Link
            key={r.version}
            href={r.href}
            className="group flex flex-col gap-4 p-2 pb-6"
          >
            <ReleaseCard codename={r.codename} />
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
          </Link>
        ))}
      </Cells>
      <HatchRow />
    </main>
  );
}
