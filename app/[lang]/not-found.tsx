import { PageTitle, Prose } from "@/components/Page";
import { ISSUES_URL } from "@/lib/constants";
import LocaleAnchor from "@/components/LocaleAnchor";

export default function NotFound() {
  return (
    <main className="w-full">
      <PageTitle>Sahifa topilmadi | 404</PageTitle>
      <Prose>
        <p>
          <LocaleAnchor href={ISSUES_URL}>
            Bizga bu haqida xabar bering
          </LocaleAnchor>
        </p>
      </Prose>
    </main>
  );
}
