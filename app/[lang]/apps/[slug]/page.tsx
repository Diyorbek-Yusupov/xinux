import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRightIcon, LinkIcon } from "nextra/icons";
import { apps } from "@/data/apps";
import { Cells, HatchRow, Row, SectionTitle } from "@/components/Page";
import { AppIcon } from "@/components/AppCard";
import { UserIcon, VerifiedIcon } from "@/components/icons";
import ImageSlider from "@/components/ImageSlider";
import { GIT_URL } from "@/lib/constants";
import LocaleAnchor from "@/components/LocaleAnchor";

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

  const actions = [
    {
      title: "Manba kodi",
      description: "O'zgarishlar kiriting",
      href: app.href,
    },
    {
      title: "Xatolik haqida xabar berish",
      description: "Topilgan muammoni issue sifatida yuboring",
      href: `${app.href}/issues`,
    },
    {
      title: "Tarjima qilish",
      description: "Ilovani o'zbek tiliga tarjima qilishga yordam bering",
      href: app.href,
    },
    {
      title: "Hamjamiyat chati",
      description: "Savollaringizni Telegram chatda bering",
      href: "https://t.me/xinux",
    },
  ];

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
      <HatchRow />
      <SectionTitle>Hissa qo'shing</SectionTitle>
      <Cells className="sm:grid-cols-2 lg:grid-cols-4">
        {actions.map((action) => (
          <LocaleAnchor
            key={action.title}
            href={action.href}
            className="group flex flex-col gap-3 px-6 py-7 sm:px-10"
          >
            <span className="flex items-start justify-between gap-3">
              <span className="text-[17px] font-semibold">{action.title}</span>
              <ArrowRightIcon className="size-4.5 shrink-0 text-(--subtle) transition-transform group-hover:translate-x-1 group-hover:text-(--fg)" />
            </span>
            <span className="text-[14.5px] leading-normal text-(--muted)">
              {action.description}
            </span>
          </LocaleAnchor>
        ))}
      </Cells>

      {app.contributors && (
        <>
          <HatchRow />
          <SectionTitle>Hissa qo'shganlar</SectionTitle>
          <Cells className="sm:grid-cols-2 lg:grid-cols-4">
            {app.contributors.map((c) => (
              <LocaleAnchor
                key={c.login}
                href={`${GIT_URL}/${c.login}`}
                className="group flex items-center gap-4 px-6 py-6 sm:px-10"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-(--line) bg-(--chip) text-(--subtle)">
                  <UserIcon className="size-5.5" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate font-semibold">
                    {c.name ?? c.login}
                  </span>
                  <span className="truncate font-mono text-sm text-(--muted)">
                    @{c.login}
                  </span>
                </span>
                <ArrowRightIcon className="size-4.5 text-(--subtle) transition-transform group-hover:translate-x-1" />
              </LocaleAnchor>
            ))}
          </Cells>
        </>
      )}
    </main>
  );
}
