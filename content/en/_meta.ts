import type { MetaRecord } from "nextra";

const meta: MetaRecord = {
  "*": { theme: { timestamp: false, breadcrumb: false } },
  index: {
    title: "Home",
    type: "page",
    display: "hidden",
  },
  learn: {
    title: "Guide",
    type: "page",
    href: "/en/learn",
  },
  links: {
    title: "Useful links",
    type: "page",
    href: "/en/links",
  },
  apps: {
    title: "Apps",
    type: "page",
    href: "/en/apps",
  },
  releases: {
    title: "Releases",
    type: "page",
    href: "/en/releases",
  },
  l10n: {
    title: "Localization",
    type: "page",
    href: "/en/l10n",
  },
  download: {
    title: "Download",
    type: "page",
    href: "/en/download",
  },
  utils: {
    title: "Utilities",
    type: "page",
    href: "/en/utils",
  },
  "not-found": { display: "hidden" },
};

export default meta;
