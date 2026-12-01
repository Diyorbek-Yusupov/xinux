import { Anchor } from "nextra/components";
import { HatchRow, PageTitle, Prose } from "@/components/site/Page";
import { ISSUES_URL } from "@/lib/constants";

export default function NotFound() {
  return (
    <main className="w-full">
      <PageTitle>Sahifa topilmadi | 404</PageTitle>
      <Prose>
        <p>
          <Anchor href={ISSUES_URL}>Bizga bu haqida xabar bering</Anchor>
        </p>
      </Prose>
      <HatchRow />
    </main>
  );
}
