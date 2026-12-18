"use client";

import type { ComponentProps } from "react";
import { useParams } from "next/navigation";
import { Anchor } from "nextra/components";

function LocaleAnchor({ href, ...props }: ComponentProps<typeof Anchor>) {
  const { lang } = useParams();

  const localeHref =
    typeof href === "string" &&
    href.startsWith("/") &&
    !href.startsWith(`/${lang}/`) &&
    href !== `/${lang}` &&
    lang
      ? `/${lang}${href}`
      : href;

  return <Anchor href={localeHref} {...props} />;
}

export default LocaleAnchor;
