import type { Metadata } from "next";
import { HatchRow, PageTitle } from "@/components/Page";
import { releases } from "@/data/releases";
import ReleaseCardGrid from "@/components/ReleaseCardGrid";

export const metadata: Metadata = {
  title: "Relizlar",
  description:
    "Xinux operatsion tizimining barcha relizlari va o'zgarishlar jurnali",
};

export default function ReleasesPage() {
  return (
    <main className="w-full">
      <PageTitle>Reliz eslatmalari</PageTitle>
      <HatchRow />
      <ReleaseCardGrid releases={releases} />
      <HatchRow />
    </main>
  );
}
