"use client";

import { usePathname } from "next/navigation";
import { Search } from "nextra/components";
import { setMenu, useMenu, useConfig } from "nextra-theme-docs";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { CloseIcon, MenuIcon } from "@/components/icons";
import type { Dictionary } from "@/lib/i18n";
import LocaleAnchor from "./LocaleAnchor";

function Navbar({ t }: { t: Dictionary["navbar"] }) {
  const pathname = usePathname();
  const menuOpen = useMenu();
  const { normalizePagesResult } = useConfig();
  const navItems = normalizePagesResult.topLevelNavbarItems;
  return (
    <header className="sticky top-0 z-30 h-(--nextra-navbar-height) border-b border-(--line) bg-(--bg)/85 backdrop-blur-md backdrop-saturate-[1.8]">
      <div className="mx-auto flex h-full max-w-360 items-center gap-2 px-6">
        <LocaleAnchor
          href="/"
          className="mr-auto flex items-center gap-2.5 text-(--fg)"
        >
          <Logo width={36} />
          <span className="text-lg font-semibold tracking-tight">Xinux</span>
        </LocaleAnchor>

        <nav className="ml-4 hidden scrollbar-none items-center overflow-x-auto md:flex">
          {navItems.map((item) => {
            const href = item.route ?? ("href" in item && item.href);
            const active =
              pathname === href || pathname.startsWith(href + "/");

            return (
              <LocaleAnchor
                key={href}
                href={href}
                className={`rounded-lg px-2.5 py-1.5 text-sm whitespace-nowrap hover:text-(--fg) ${active ? "text-(--fg)" : "text-(--muted)"} `}
              >
                {item.title}
              </LocaleAnchor>
            );
          })}
        </nav>

        <Search
          placeholder={t.searchPlaceholder}
          loading={t.searchLoading}
          emptyResult={t.searchEmpty}
          errorText={t.searchError}
          className="hidden md:flex"
        />
        <ThemeToggle />
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-(--muted) md:hidden"
          onClick={() => setMenu((open) => !open)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
