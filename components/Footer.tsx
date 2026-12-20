import { Cells, HatchRow, Row } from "@/components/Page";
import Logo from "@/components/Logo";
import { ISSUES_URL } from "@/lib/constants";
import type { Dictionary } from "@/lib/i18n";
import { LocaleSwitch } from "nextra-theme-docs";
import LocaleAnchor from "./LocaleAnchor";

type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

interface FooterLinkGroup {
  title: string;
  links: LinkItem[];
}

const getFooterLinks = (t: Dictionary["footer"]): FooterLinkGroup[] => [
  {
    title: t.pages.title,
    links: [
      {
        label: t.pages.learn,
        href: "/learn",
      },
      {
        label: t.pages.links,
        href: "/links",
      },
      {
        label: t.pages.apps,
        href: "/apps",
      },
      {
        label: t.pages.releases,
        href: "/releases",
      },
      {
        label: t.pages.download,
        href: "/download",
      },
    ],
  },
  {
    title: t.community.title,
    links: [
      {
        label: t.community.chat,
        href: "https://t.me/xinux",
        external: true,
      },
      {
        label: t.community.l10n,
        href: "https://t.me/uzbekl10n",
        external: true,
      },
      {
        label: t.community.source,
        href: "https://git.oss.uzinfocom.uz/xinux/website",
        external: true,
      },
      {
        label: t.community.issues,
        href: ISSUES_URL,
        external: true,
      },
    ],
  },
];

function Footer({ t }: { t: Dictionary["footer"] }) {
  return (
    <footer className="w-full [body:has(.nextra-toc)_&]:border-t [body:has(.nextra-toc)_&]:border-(--line)">
      <HatchRow />
      <Cells className="sm:grid-cols-2 md:grid-cols-3">
        <div className="px-6 py-8 sm:col-span-2 sm:px-10 md:col-span-1">
          <LocaleAnchor
            href="/"
            className="mr-auto flex items-center gap-2.5 text-(--fg)"
          >
            <Logo width={36} />
            <span className="text-lg font-semibold tracking-tight">Xinux</span>
          </LocaleAnchor>
          <p className="mt-3.75 text-[15px] leading-[1.7] text-(--muted)">
            {t.description}
          </p>
          <LocaleSwitch className="mt-6" />
        </div>
        {getFooterLinks(t).map((group) => (
          <div key={group.title} className="px-6 py-8 sm:px-10">
            <h3 className="mb-3.75 font-mono text-sm text-(--subtle)">
              {group.title}
            </h3>
            <ul className="space-y-2.5">
              {group.links.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      className="text-[15px] leading-[1.7] text-(--muted)"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <LocaleAnchor
                      className="text-[15px] leading-[1.7] text-(--muted)"
                      href={link.href}
                    >
                      {link.label}
                    </LocaleAnchor>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Cells>
      <Row innerClassName="px-6 py-3 sm:px-10 text-center">
        <p className="font-mono text-sm text-(--subtle)">
          © {new Date().getFullYear()} {t.copyright}
        </p>
      </Row>
    </footer>
  );
}

export default Footer;
