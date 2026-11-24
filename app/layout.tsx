import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { getPageMap } from "nextra/page-map";
import { Layout } from "nextra-theme-docs";
import Navbar from "@/components/site/Navbar";
import "nextra-theme-docs/style.css";
import "./global.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Xinux",
    default: "Xinux",
  },
  description:
    "NixOS va Xinux haqida yozilgan yordamchi ma'lumot va qo'llanmalar.",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pageMap = await getPageMap();
  return (
    <html
      lang="uz"
      className={`${inter.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Layout
          pageMap={pageMap}
          navbar={<Navbar />}
          footer={null}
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
