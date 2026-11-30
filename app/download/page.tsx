import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowRightIcon } from "nextra/icons";
import { DownloadIcon } from "@/components/site/icons";
import {
  Cells,
  HatchRow,
  PageTitle,
  Prose,
  SectionTitle,
} from "@/components/site/Page";
import { type HydraReleaseType, latestIso } from "@/lib/hydra";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Operatsion Tizimni Yuklash",
  description:
    "Ushbu sahifada siz Xinux tomonidan yaratilgan operatsion tizimni yuklab olsangiz bo'ladi",
};

const ISSUES_URL = "https://git.oss.uzinfocom.uz/xinux/website/issues";

interface DownloadCardProps {
  type: HydraReleaseType;
  label: string;
}

async function DownloadCard({ type, label }: DownloadCardProps) {
  let title: string;
  let href: string | undefined;

  try {
    const iso = await latestIso(type);
    if (iso) {
      title = `${iso.name} ${label}`;
      href = iso.url;
    } else {
      title = `Hali ${label} chiqarilmaganga o'xshaydi`;
    }
  } catch {
    title = "Xatolik yuz berdi!";
    href = ISSUES_URL;
  }

  const content = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-(--chip) shadow-[inset_0_0_0_1px_var(--line)]">
        <DownloadIcon />
      </span>
      <span className="flex-1 text-lg font-medium">{title}</span>
    </>
  );
  const box = "group flex items-center gap-4 px-6 py-7 sm:px-10";

  return href ? (
    <a href={href} className={box}>
      {content}
      <ArrowRightIcon className="size-4.5 shrink-0 text-(--subtle) transition-transform group-hover:translate-x-1 group-hover:text-(--fg)" />
    </a>
  ) : (
    <div className={box}>{content}</div>
  );
}

function CardFallback() {
  return (
    <div className="flex items-center gap-4 px-6 py-7 text-lg text-(--muted) sm:px-10">
      Yuklanmoqda...
    </div>
  );
}

function DownloadPage() {
  return (
    <main className="w-full">
      <PageTitle>Xinux Operatsion Tizimi</PageTitle>
      <Prose>
        <p>
          Xinux Operatsion tizimi GNOME ishchi muhitida va NixOS ustida yozilgan
          hisoblanib, Rust dasturlash tili orqali to'laqon nativ GTK muhitga
          erishishga harakat qiladi. Hamda, tizim (tez kunda) to'laqon o'zbek
          tarjima qilingan hisoblanib, unda o'zbek dasturchilari tomonidan
          yozilgan dasturlar ishlatish yanada osonlashtirilgan.
        </p>
        <p>
          Operatsion tizim ikki turda taqdim etiladi, stabil va nostabil.
          Nostabil shakl stabil shaklga nisbatan sinovlardan o'tmagan va
          xatoliklarga ega bo'lishi mumkin. Agar o'z xissangiz qo'shish va Xinux
          hamjamiyati va uning mehnatini qo'llab quvvatlamoqchi bo'lsangiz,
          nostabil shakl o'rnatib, yuzaga kelgan kamchiliklarni bizga yollang!
        </p>
      </Prose>
      <HatchRow />
      <SectionTitle>Yuklash</SectionTitle>
      <Cells className="md:grid-cols-2">
        <Suspense fallback={<CardFallback />}>
          <DownloadCard type="stable" label="stabil" />
        </Suspense>
        <Suspense fallback={<CardFallback />}>
          <DownloadCard type="unstable" label="nostabil" />
        </Suspense>
      </Cells>
      <HatchRow />
    </main>
  );
}

export default DownloadPage;
