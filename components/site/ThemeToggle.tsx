import { useTheme } from "nextra-theme-docs";
import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/site/icons";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);
  const isDark = isMounted && resolvedTheme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex shrink-0 size-10 items-center justify-center rounded-full text-(--muted) hover:bg-(--chip) hover:text-(--fg)"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

export default ThemeToggle;
