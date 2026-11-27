import { Metadata } from "next";
import { Cells, HatchRow, PageTitle } from "@/components/site/Page";
import { apps } from "@/data/apps";
import AppCard from "@/components/AppCard";

export const metadata: Metadata = {
  title: "Ilovalar",
  description: "Xinux operatsion tizimida o'rnatilgan ilovalar",
};

export default function AppsPage() {
  return (
    <main className="w-full">
      <PageTitle>Ilovalar</PageTitle>
      <HatchRow />
      <Cells className="md:grid-cols-2">
        {apps.map((app) => (
          <AppCard key={app.name} {...app} />
        ))}
      </Cells>
    </main>
  );
}
