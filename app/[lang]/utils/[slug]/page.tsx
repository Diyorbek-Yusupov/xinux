import type { Metadata } from "next";
import { notFound } from "next/navigation";
import X2Nix from "@/components/X2Nix";
import { PageTitle, Prose, Row } from "@/components/Page";
import { utils } from "@/data/utils";
import LocaleAnchor from "@/components/LocaleAnchor";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return utils.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const util = utils.find((u) => u.slug === slug);
  return util ? { title: util.title } : {};
}

export default async function UtilPage({ params }: { params: Params }) {
  const { slug } = await params;
  const util = utils.find((u) => u.slug === slug);
  if (!util) notFound();

  return (
    <main className="w-full">
      <PageTitle>{util.title}</PageTitle>
      <Row innerClassName="p-2">
        <X2Nix type={util.type} />
      </Row>
      <Prose>
        <p>
          Ushbu dastur{" "}
          <LocaleAnchor href="https://t.me/bahr0m04">Bahrom</LocaleAnchor>,{" "}
          <LocaleAnchor href="https://t.me/boboshersnotes">
            Bobosher
          </LocaleAnchor>{" "}
          va <LocaleAnchor href="https://t.me/shakhzodme">Shaxzod</LocaleAnchor>{" "}
          lar yordamida tuzilgan.
        </p>
      </Prose>
    </main>
  );
}
