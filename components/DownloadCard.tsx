import { ArrowRightIcon } from "nextra/icons";
import { DownloadIcon } from "@/components/icons";
import { type HydraReleaseType, latestIso } from "@/lib/hydra";
import { ISSUES_URL } from "@/lib/constants";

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

export default DownloadCard;
