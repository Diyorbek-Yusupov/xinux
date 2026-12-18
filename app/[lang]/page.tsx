import type { Metadata } from "next";
import { ImageZoom } from "nextra/components";
import { HatchRow, LinkCards, PageTitle, Prose, Row } from "@/components/Page";
import cover from "@/public/learn/images/cover-projects.jpg";
import LocaleAnchor from "@/components/LocaleAnchor";

export const metadata: Metadata = {
  title: "Linux rivojlantirish hamjamiyati",
  description:
    "Biz yagona o'zbek Linux hamjamiyati hisoblanib, Linux va uning ekotizimidan foydalanish bilan chegaralanmagan holda unga o'z hissamizni qo'shishda ham ishtirok etamiz.",
};

export default function HomePage() {
  return (
    <main className="w-full">
      <PageTitle className="text-5xl sm:text-7xl lg:text-[88px]">
        Xullas, NixOS da Linux...
      </PageTitle>
      <HatchRow />
      <Row innerClassName="p-2">
        <ImageZoom
          src={cover}
          alt="NixOS"
          className="block w-full rounded-lg object-cover"
          placeholder="blur"
          preload
        />
      </Row>
      <Prose>
        <p>
          Bizning hamjamiyatimiz tomonidan olib boriladigan ma’lumotlar ombori
          va yordamchi resursimizga xush kelibsiz! Ushbu portalda Linux va unga
          NixOS nuqtayi-nazaridan qarab, uning texnik tavsifi va tuzilishi
          haqida ma’lumotlar olishingiz mumkin. Hamda, bizning hamjamiyat
          foydalanish bilan chegaralanmagan holda, unga o’z hissangizni qo’shish
          yo’llari bilan tanishtiradi.
        </p>
        <p>
          Portalda qo’llanma mavjud va qo’llanma har taraflama NixOS ning turli
          jihatlarini qamrab olishga qaratilgan va davomiy ravishda to’ldirilib
          boriladi. Agar qo’llanmada biron xatolik yoki noaniqlik topsangiz,
          bizning{" "}
          <LocaleAnchor href="https://t.me/xinux">
            hamjamiyatimiz chatida
          </LocaleAnchor>{" "}
          bu xatolik haqida xabar berishingiz mumkin.
        </p>
        <p>
          Qo'llanma kitob asosan{" "}
          <LocaleAnchor href="https://github.com/ryan4yin">
            ryan4yin
          </LocaleAnchor>{" "}
          tomonidan yozilgan bo'lib,{" "}
          <strong>
            <LocaleAnchor href="https://t.me/uzbekl10n">
              O'zbek Mahalliylashtirish guruhi
            </LocaleAnchor>
          </strong>{" "}
          tomonidan texnik tarjima qilingan, ko'pincha amaliy bilimlar uning
          tajribalaridan kelib chiqib yozilgan. Ha, tushunib turganlaringizday,
          bu rasmiy manba emas, tarqoq. Rasmiy manbani ingliz tilida{" "}
          <LocaleAnchor href="https://nixos-and-flakes.thiscute.world/preface">
            shu yerdan
          </LocaleAnchor>{" "}
          topishingiz mumkin.
        </p>
        <p>
          Agar Linux rivojiga hissa qo'shish va hamda Linux dasturlari
          interfeysiga o'zbek tili qo'shish niyatida bo'lsangiz, iltimos pastda
          keltirilgan havolalardan{" "}
          <LocaleAnchor href="/l10n">"Hissa qo'shish"</LocaleAnchor> ni bosish
          orqali tarjimonlikka o'ting.
        </p>
      </Prose>
      <LinkCards
        items={[
          { title: "So'zboshi", href: "/learn" },
          { title: "Foydali havolalar", href: "/links" },
          { title: "Hissa qo'shish", href: "/l10n" },
        ]}
      />
    </main>
  );
}
