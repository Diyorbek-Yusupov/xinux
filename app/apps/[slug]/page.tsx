import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LinkIcon } from "nextra/icons";
import { apps } from "@/data/apps";
import { HatchRow, Row } from "@/components/Page";
import { AppIcon } from "@/components/AppCard";
import { VerifiedIcon } from "@/components/icons";
import ImageSlider from "@/components/ImageSlider";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = apps.find((a) => a.slug === slug);
  return app ? { title: app.name } : {};
}

export default async function AppPage({ params }: { params: Params }) {
  const { slug } = await params;
  const app = apps.find((a) => a.slug === slug);
  if (!app) notFound();
  return (
    <main>
      <Row innerClassName="h-12 sm:h-16" />
      <Row innerClassName="sm:px-10 px-6 py-8 flex flex-col sm:flex-row sm:items-center gap-8">
        <AppIcon icon={app.icon} />
        <div>
          <div className="flex items-center gap-2 lg:gap-4">
            <h1 className="text-[34px] leading-none font-medium text-balance md:text-[48px] lg:text-[56px]">
              {app.name}
            </h1>
            {app.verified && (
              <VerifiedIcon className="text-(--accent) lg:size-6" />
            )}
          </div>
          <p className="mt-3 text-(--subtle)">{app.description}</p>
        </div>
        <a
          className="flex items-center justify-center gap-2 rounded-full border border-(--line) bg-(--fg) px-6 py-3 font-semibold whitespace-nowrap text-(--bg) sm:ml-auto"
          href={app.href}
          target="_blank"
          rel="noreferrer"
        >
          <LinkIcon className="size-4.5" />
          Manba kodi
        </a>
      </Row>
      <HatchRow />
      <Row innerClassName="p-2">
        <ImageSlider images={app.screenshots} />
      </Row>
    </main>
  );
}
