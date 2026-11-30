export interface Release {
  version: string;
  codename: string;
  date: string;
  href: string;
  featured?: boolean;
}

export type ReleaseType = "stable" | "unstable" | "eol" | "dev";

export interface ReleaseSchedule {
  version: string;
  type: ReleaseType;
  date: string;
  maintainer?: string;
}

export const releases: Release[] = [
  {
    version: "26.05",
    codename: "Mahalla",
    date: "May 2026",
    href: "/releases/26.05",
    featured: true,
  },
  {
    version: "25.11",
    codename: "Jadid",
    date: "Noyabr 2025",
    href: "/releases/25.11",
  },
  {
    version: "25.05",
    codename: "Sharaf",
    date: "Aprel/May 2025",
    href: "/releases/25.05",
  },
];

export const schedules: ReleaseSchedule[] = [
  {
    version: "25.05 (Sharaf)",
    type: "stable",
    date: "Aprel/May",
    maintainer: "orzklv",
  },
  {
    version: "25.11 (Jadid)",
    type: "stable",
    date: "Noyabr",
    maintainer: "bahrom04",
  },
  {
    version: "26.05 (Mahalla)",
    type: "unstable",
    date: "Noyabr–May",
    maintainer: "bahrom04",
  },
  {
    version: "26.05 (Mahalla)",
    type: "stable",
    date: "May–Sentyabr",
    maintainer: "let-rec",
  },
];
