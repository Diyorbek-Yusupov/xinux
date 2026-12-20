"use client";

import { PageTitle, Prose } from "@/components/Page";
import { ISSUES_URL } from "@/lib/constants";
import LocaleAnchor from "@/components/LocaleAnchor";
import { useLayoutEffect } from "react";
// import RootLayout from "@/app/[lang]/layout";

const languages = ["uz", "ru", "en"];

export default function GlobalNotFound() {
  useLayoutEffect(() => {
    window.cookieStore.get("NEXT_LOCALE").then((cookie) => {
      let lang = cookie?.value;
      if(!lang || !languages.includes(lang)) {
        lang = "uz";
      }
      window.location.replace(`/${lang}/not-found`);
    });
  }, []);
  return null;
}
