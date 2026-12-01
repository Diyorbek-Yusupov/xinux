import { Suspense } from "react";
import type { Metadata } from "next";
import {
  Cells,
  HatchRow,
  PageTitle,
  Prose,
  SectionTitle,
} from "@/components/Page";
import DownloadCard from "@/components/DownloadCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Operatsion Tizimni Yuklash",
  description:
    "Ushbu sahifada siz Xinux tomonidan yaratilgan operatsion tizimni yuklab olsangiz bo'ladi",
};

function DownloadPage() {
  const fallback = (
    <div className="flex items-center gap-4 px-6 py-7 text-lg text-(--muted) sm:px-10">
      Yuklanmoqda...
    </div>
  );
  return (
    <main className="w-full">
      <PageTitle>Xinux Operatsion Tizimi</PageTitle>
      <Prose>
        <p>
          Xinux Operatsion tizimi GNOME ishchi muhitida va NixOS ustida yozilgan
          hisoblanib, Rust dasturlash tili orqali to'laqon nativ GTK muhitga
          erishishga harakat qiladi. Hamda, tizim (tez kunda) to'laqon o'zbek
          tarjima qilingan hisoblanib, unda o'zbek dasturchilari tomonidan
          yozilgan dasturlar ishlatish yanada osonlashtirilgan.
        </p>
        <p>
          Operatsion tizim ikki turda taqdim etiladi, stabil va nostabil.
          Nostabil shakl stabil shaklga nisbatan sinovlardan o'tmagan va
          xatoliklarga ega bo'lishi mumkin. Agar o'z xissangiz qo'shish va Xinux
          hamjamiyati va uning mehnatini qo'llab quvvatlamoqchi bo'lsangiz,
          nostabil shakl o'rnatib, yuzaga kelgan kamchiliklarni bizga yollang!
        </p>
      </Prose>
      <HatchRow />
      <SectionTitle>Yuklash</SectionTitle>
      <Cells className="md:grid-cols-2">
        <Suspense fallback={fallback}>
          <DownloadCard type="stable" label="stabil" />
        </Suspense>
        <Suspense fallback={fallback}>
          <DownloadCard type="unstable" label="nostabil" />
        </Suspense>
      </Cells>
      <HatchRow />
    </main>
  );
}

export default DownloadPage;
