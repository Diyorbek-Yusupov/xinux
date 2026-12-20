import type { MetaRecord } from "nextra";

const meta: MetaRecord = {
  "*": { theme: { timestamp: false, breadcrumb: false } },
  index: {
    title: "Главная",
    type: "page",
    display: "hidden",
  },
  learn: {
    title: "Руководство",
    type: "page",
    href: "/ru/learn",
  },
  links: {
    title: "Полезные ссылки",
    type: "page",
    href: "/ru/links",
  },
  apps: {
    title: "Приложения",
    type: "page",
    href: "/ru/apps",
  },
  releases: {
    title: "Релизы",
    type: "page",
    href: "/ru/releases",
  },
  l10n: {
    title: "Локализация",
    type: "page",
    href: "/ru/l10n",
  },
  download: {
    title: "Скачать",
    type: "page",
    href: "/ru/download",
  },
  utils: {
    title: "Утилиты",
    type: "page",
    href: "/ru/utils",
  },
  "not-found": { display: "hidden" },
};

export default meta;
