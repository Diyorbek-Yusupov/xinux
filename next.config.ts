import type { NextConfig } from "next";
import nextra from "nextra";

const withNextra = nextra({
  defaultShowCopyCode: true,
  unstable_shouldAddLocaleToLinks: true,
});

const nextConfig: NextConfig = {
  output: "export",
  i18n: { locales: ["uz", "ru", "en"], defaultLocale: "uz" },
  images: { unoptimized: true },
  turbopack: {
    resolveAlias: {
      "next-mdx-import-source-file": "./mdx-components.tsx",
    },
  },
};

export default withNextra(nextConfig);
