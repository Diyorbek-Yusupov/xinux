import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { getPageMap } from "nextra/page-map";
import { Layout } from "nextra-theme-docs";
import type { PageMapItem } from "nextra";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "nextra-theme-docs/style.css";
import "../global.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

const OG_IMAGE_URL = "https://xinux.uz/og-image.jpg";

export const metadata: Metadata = {
  metadataBase: new URL("https://xinux.uz"),
  title: {
    template: "%s | Xinux",
    default: "Xinux",
  },
  description:
    "NixOS va Xinux haqida yozilgan yordamchi ma'lumot va qo'llanmalar.",
  openGraph: {
    images: [OG_IMAGE_URL],
  },
  icons: {
    icon: [
      {
        type: "image/png",
        sizes: "32x32",
        url: "/favicon-32x32.png",
      },
      {
        type: "image/png",
        sizes: "16x16",
        url: "/favicon-16x16.png",
      },
    ],
    apple: {
      type: "image/png",
      sizes: "180x180",
      url: "/apple-touch-icon.png",
    },
  },
  manifest: "/site.webmanifest",
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE_URL],
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "uz" }];
}

function localizePageMap(pageMap: PageMapItem[], lang: string) {
  const actualPageMap = pageMap.find((i) => "name" in i && i.name === "[lang]");
  if (!actualPageMap) return pageMap;
}

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const pageMap = await getPageMap();
  const localizedPageMap = localizePageMap(pageMap, lang);
  console.log("pageMap", lang, pageMap);
  // const pageMap = localizePageMap(await getPageMap(`/${lang}`), lang);
  return (
    <html
      lang={lang}
      className={`${inter.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Layout
          pageMap={pageMap}
          navbar={<Navbar />}
          footer={<Footer />}
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
          toc={{ title: "Ushbu sahifada", backToTop: "Yuqoriga qaytish" }}
          feedback={{ content: null }}
          editLink={false}
          copyPageButton={false}
          themeSwitch={{ dark: "Qora", light: "Oq", system: "Tizim" }}
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
