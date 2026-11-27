"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "nextra/icons";
import type { App } from "@/data/apps";
import Logo from "@/components/site/Logo";
import { VerifiedIcon } from "@/components/site/icons";

export default function AppCard({
  name,
  description,
  icon,
  href,
  verified,
}: App) {
  const [iconError, setIconError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const iconSrc = icon ? `/api/icon?url=${encodeURIComponent(icon)}` : null;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setIconError(true);
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-5 px-6 py-8 sm:px-10"
    >
      {iconSrc && !iconError ? (
        <img
          ref={imgRef}
          src={iconSrc}
          alt=""
          width={64}
          height={64}
          className="size-16 shrink-0"
          onError={() => setIconError(true)}
        />
      ) : (
        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-(--chip) shadow-[inset_0_0_0_1px_var(--line)]">
          <Logo width={40} />
        </span>
      )}

      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center gap-1.5 text-xl font-semibold tracking-tight">
          {name}
          {verified && <VerifiedIcon className="text-(--accent)" />}
        </span>
        <span className="text-[15px] text-(--muted)">{description}</span>
      </span>

      <ArrowRightIcon className="size-4.5 shrink-0 text-(--subtle) transition-transform group-hover:translate-x-1 group-hover:text-(--fg)" />
    </a>
  );
}
