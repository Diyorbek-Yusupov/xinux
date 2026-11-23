import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Xinux",
  description:
    "NixOS va Xinux haqida yozilgan yordamchi ma'lumot va qo'llanmalar.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
