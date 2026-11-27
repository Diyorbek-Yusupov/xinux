import type { Metadata } from "next";
import type { MDXComponents } from "mdx/types";
import { Anchor } from "nextra/components";
import { LinkGroup, LinkSection } from "@/components/site/LinkList";
import Content from "./content.mdx";

export const metadata: Metadata = {
  title: "Foydali havolalar",
  description:
    "Ushbu sahifada Nix va NixOS o‘rganish uchun qo‘shimcha foydali havolalarni topasiz",
};

const components: MDXComponents = {
  LinkSection,
  LinkGroup,
  ul: (props) => <ul {...props} className="divide-y divide-(--line)" />,
  li: (props) => (
    <li
      {...props}
      className="py-3.5 text-[15.5px] leading-relaxed text-(--muted)"
    />
  ),
  a: (props) => (
    <Anchor {...props} className="font-medium text-(--fg) hover:underline" />
  ),
};

function LinksPage() {
  return (
    <main className="w-full">
      <Content components={components} />
    </main>
  );
}

export default LinksPage;
