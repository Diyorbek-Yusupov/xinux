"use client";

import { useEffect, useState } from "react";
import { ArrowRightIcon } from "nextra/icons";
import { DownloadIcon } from "@/components/icons";
import { type HydraReleaseType, type Iso, latestIso } from "@/lib/hydra";
import { ISSUES_URL } from "@/lib/constants";

interface DownloadCardProps {
  type: HydraReleaseType;
  label: string;
}

interface State {
  data: Iso | null;
  error: boolean;
  loading: boolean;
}

function DownloadCard({ type, label }: DownloadCardProps) {
  const [state, setState] = useState<State>({
    data: null,
    error: false,
    loading: true,
  });

  useEffect(() => {
    (async () => {
      try {
        const data = await latestIso(type);
        setState((prev) => ({ ...prev, data }));
      } catch (e) {
        setState((prev) => ({ ...prev, error: true }));
        console.error(e);
      } finally {
        setState((prev) => ({ ...prev, loading: false }));
      }
    })();
  }, [type]);

  if (state.loading) {
    return (
      <div className="flex items-center gap-4 px-6 py-7 text-lg text-(--muted) sm:px-10">
        Yuklanmoqda...
      </div>
    );
  }

  let title: string;
  let href: string | undefined;

  if (state.error) {
    title = "Xatolik yuz berdi!";
    href = ISSUES_URL;
  } else if (state.data) {
    title = `${state.data.name} ${label}`;
    href = state.data.url;
  } else {
    title = `Hali ${label} chiqarilmaganga o'xshaydi`;
  }

  const content = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-(--line) bg-(--chip)">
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
