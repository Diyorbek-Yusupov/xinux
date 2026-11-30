import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anchor } from "nextra/components";
import X2Nix from "@/components/X2Nix";
import { PageTitle, Prose, Row } from "@/components/site/Page";
import { utils } from "@/data/utils";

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
          Ushbu dastur <Anchor href="https://t.me/bahr0m04">Bahrom</Anchor>,{" "}
          <Anchor href="https://t.me/boboshersnotes">Bobosher</Anchor> va{" "}
          <Anchor href="https://t.me/shakhzodme">Shaxzod</Anchor> lar yordamida
          tuzilgan.
        </p>
      </Prose>
    </main>
  );
}
