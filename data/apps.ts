export interface App {
  name: string;
  description: string;
  href: string;
  icon?: string;
  verified?: boolean;
  slug: string;
  screenshots?: string[];
}

export const apps: App[] = [
  {
    name: "Xeonitte",
    description: "Xinux uchun maxsus ishlab chiqilgan ilova",
    href: "https://git.oss.uzinfocom.uz/xinux/xeonitte",
    icon: "/assets/xeonitte.svg",
    verified: true,
    slug: "xeonitte",
    screenshots: [
      "/assets/xeonitte-img-1.png",
      "/assets/eimzo-manager-img-1.png",
    ],
  },
  {
    name: "Software Center",
    description: "Dasturlarni o'rnatish va boshqarish markazi",
    href: "https://git.oss.uzinfocom.uz/xinux/software-center",
    icon: "/assets/software-center.svg",
    verified: true,
    slug: "software-center",
    screenshots: ["/assets/software-center-img-1.png"],
  },
  {
    name: "Module Manager",
    description: "NixOS modullarini boshqarish vositasi",
    href: "https://git.oss.uzinfocom.uz/xinux/module-manager",
    icon: "/assets/module-manager.svg",
    verified: true,
    slug: "module-manager",
  },
  {
    name: "E-IMZO Manager",
    description: "Elektron raqamli imzo bilan ishlash dasturi",
    href: "https://git.oss.uzinfocom.uz/xinux/e-imzo-manager",
    icon: "/assets/eimzo-manager.svg",
    verified: true,
    slug: "e-imzo-manager",
    screenshots: ["/assets/eimzo-manager-img-1.png"],
  },
];
