import type { Metadata } from "next";
import { HatchRow, LinkCards, PageTitle, Prose } from "@/components/site/Page";
import { utils } from "@/data/utils";

export const metadata: Metadata = {
  title: "Foydali dasturlar",
};

export default function UtilsPage() {
  return (
    <main className="w-full">
      <PageTitle>Foydali dasturlar</PageTitle>
      <Prose>
        <p>
          Ushbu dasturlar Nix foydalanuvchilari uchun biron uzoq yoki
          takrorlanuvchan vazifalarni tezda amalga oshirishga yordam beradi.
          Ushbu ro'yxatdan o'zingizga kerakli dasturni tanlab, kerakli sahifaga
          o'tib o'ling. Dasturlar jamiyat a'zolari tomonidan taqdim etilgan va
          muntazam ravishda a'zolarimiz tomonidan qo'llab-quvvatlab boriladi.
          Biron xatolikga duch kelsangiz, bizning telegram chatimizda habar
          qoldirishni unutmang!
        </p>
      </Prose>
      <HatchRow />
      <LinkCards
        items={utils.map((u) => ({ title: u.card, href: `/utils/${u.slug}` }))}
      />
      <HatchRow />
    </main>
  );
}
