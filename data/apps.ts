export interface App {
  name: string;
  description: string;
  href: string;
  icon?: string;
  verified?: boolean;
  slug: string;
  screenshots?: string[];
  contributors?: Contributor[];
}

interface Contributor {
  login: string;
  name?: string;
}

export const apps: App[] = [
  {
    name: "Xeonitte",
    description: "Xinux uchun maxsus ishlab chiqilgan ilova",
    href: "https://git.oss.uzinfocom.uz/xinux/xeonitte",
    icon: "/assets/xeonitte.svg",
    verified: true,
    slug: "xeonitte",
    screenshots: ["/assets/xeonitte-img-1.png"],
    contributors: [
      { login: "bahrom04" },
      { login: "rafanochi" },
      { login: "orzklv", name: "Orzklv" },
      { login: "let_rec" },
      { login: "ezozbek36" },
      { login: "lambdajon" },
      { login: "aeshakhzod", name: "Shakhzod Kudratov" },
      { login: "dyrbk", name: "Diyorbek" },
      { login: "bemeritus" },
      { login: "msft", name: "Kamol Khakimov" },
      { login: "zeta" },
      { login: "xfeusw", name: "Kamron Khamrakulov" },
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
    contributors: [
      { login: "bahrom04" },
      { login: "dyrbk", name: "Diyorbek" },
      { login: "orzklv", name: "Orzklv" },
      { login: "let_rec" },
      { login: "zeta" },
      { login: "ezozbek36" },
      { login: "bemeritus" },
      { login: "sonderua" },
    ],
  },
  {
    name: "Module Manager",
    description: "NixOS modullarini boshqarish vositasi",
    href: "https://git.oss.uzinfocom.uz/xinux/module-manager",
    icon: "/assets/module-manager.svg",
    verified: true,
    slug: "module-manager",
    contributors: [
      { login: "bahrom04" },
      { login: "orzklv", name: "Orzklv" },
      { login: "bemeritus" },
      { login: "ezozbek36" },
      { login: "dyrbk", name: "Diyorbek" },
      { login: "let_rec" },
      { login: "zeta" },
    ],
  },
  {
    name: "E-IMZO Manager",
    description: "Elektron raqamli imzo bilan ishlash dasturi",
    href: "https://git.oss.uzinfocom.uz/xinux/e-imzo-manager",
    icon: "/assets/eimzo-manager.svg",
    verified: true,
    slug: "e-imzo-manager",
    screenshots: ["/assets/eimzo-manager-img-1.png"],
    contributors: [
      { login: "bahrom04" },
      { login: "bemeritus" },
      { login: "orzklv", name: "Orzklv" },
      { login: "dyrbk", name: "Diyorbek" },
      { login: "zeta" },
      { login: "monarch-it" },
      { login: "rafanochi" },
      { login: "aeshakhzod", name: "Shakhzod Kudratov" },
    ],
  },
];
