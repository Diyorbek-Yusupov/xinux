import type { Metadata } from "next";
import ReleaseTable from "@/components/ReleaseTable";
import {
  HatchRow,
  PageTitle,
  Prose,
  Row,
  SectionTitle,
} from "@/components/site/Page";
import { schedules } from "@/data/releases";

export const metadata: Metadata = {
  title: "Reliz jadvali",
  description: "Xinux operatsion tizimining reliz jadvali va muhim sanalar",
};

export default function CalendarPage() {
  return (
    <main className="w-full">
      <PageTitle>Reliz jadvali</PageTitle>
      <Prose>
        <p>
          Xinux operatsion tizimi NixOS reliz siklini kuzatib boradi. Har 6 oyda
          yangi stabil versiya chiqariladi — may va noyabr oylarida.
        </p>
      </Prose>
      <HatchRow />
      <SectionTitle>Reliz sanalari</SectionTitle>
      <Row>
        <ReleaseTable releaseSchedules={schedules} />
      </Row>
      <HatchRow />
    </main>
  );
}
