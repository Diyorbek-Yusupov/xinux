import type { MetaRecord } from "nextra";

const meta: MetaRecord = {
  "*": { theme: { timestamp: false, breadcrumb: false } },
  index: {
    title: "Bosh sahifa",
    type: "page",
    display: "hidden",
  },
  learn: {
    title: "Qo'llanma",
    type: "page",
  },
  links: {
    title: "Foydali havolalar",
    type: "page",
  },
  apps: {
    title: "Ilovalar",
    type: "page",
    href: "/uz/apps",
  },
  releases: {
    title: "Relizlar",
    type: "page",
  },
  l10n: {
    title: "Mahalliylashtirish",
    type: "page",
  },
  download: {
    title: "Yuklash",
    type: "page",
  },
  utils: {
    title: "Foydali dasturlar",
    type: "page",
  },
  "not-found": { display: "hidden" },
};

export default meta;
