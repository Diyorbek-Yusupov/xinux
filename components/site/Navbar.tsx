"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "nextra/components";
import { setMenu, useMenu, useConfig } from "nextra-theme-docs";
import { nav } from "@/data/site";
import Logo from "@/components/site/Logo";
import ThemeToggle from "@/components/site/ThemeToggle";
import { CloseIcon, MenuIcon } from "@/components/site/icons";

function Navbar() {
  const pathname = usePathname();
  const menuOpen = useMenu();
  const { normalizePagesResult } = useConfig();
  const navItems = normalizePagesResult.topLevelNavbarItems;
  return (
    <header className="sticky top-0 z-30 h-(--nextra-navbar-height) border-b border-(--line) bg-(--bg)/85 backdrop-blur-md backdrop-saturate-[1.8]">
      <div className="mx-auto flex h-full max-w-360 items-center gap-2 px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-(--fg) mr-auto"
        >
          <Logo width={36} />
          <span className="text-lg font-semibold tracking-tight">Xinux</span>
        </Link>

        <div className="hidden xl:block w-52">
          <Search
            placeholder="Qidiruv..."
            loading="Yuklanmoqda"
            emptyResult="Qidiruv natijalari topilmadi"
          />
        </div>

        <nav className="ml-4 hidden items-center lg:flex">
          {navItems.map((item) => {
            const active =
              pathname === item.route || pathname.startsWith(item.route + "/");

            return (
              <Link
                key={item.route}
                href={item.route}
                className={`rounded-lg px-2.5 py-1.5 text-sm hover:text-(--fg) ${active ? "text-(--fg)" : "text-(--muted)"} `}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        <span className="mx-1.5 hidden h-5 w-px bg-(--line) lg:block" />
        <ThemeToggle />
        <button
          className="inline-flex items-center justify-center w-10 h-10 text-(--muted) rounded-full lg:hidden"
          onClick={() => setMenu((open) => !open)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
