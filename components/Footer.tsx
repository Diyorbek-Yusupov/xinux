import { Cells, HatchRow, Row } from "@/components/Page";
import Logo from "@/components/Logo";
import { ISSUES_URL } from "@/lib/constants";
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

const footerLinks: FooterLinkGroup[] = [
  {
    title: "Sahifalar",
    links: [
      {
        label: "Qo'llanma",
        href: "/learn",
      },
      {
        label: "Foydali havolalar",
        href: "/links",
      },
      {
        label: "Ilovalar",
        href: "/apps",
      },
      {
        label: "Relizlar",
        href: "/releases",
      },
      {
        label: "Yuklash",
        href: "/download",
      },
    ],
  },
  {
    title: "Hamjamiyat",
    links: [
      {
        label: "Telegram chat",
        href: "https://t.me/xinux",
        external: true,
      },
      {
        label: "Mahalliylashtirish guruhi",
        href: "https://t.me/uzbekl10n",
        external: true,
      },
      {
        label: "Manba kodi",
        href: "https://git.oss.uzinfocom.uz/xinux/website",
        external: true,
      },
      {
        label: "Xatolik haqida xabar berish",
        href: ISSUES_URL,
        external: true,
      },
    ],
  },
];

function Footer() {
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
            O'zbek Linux hamjamiyati, NixOS va Xinux haqida qo'llanmalar,
            ilovalar va relizlar.
          </p>
          <LocaleSwitch className="mt-6" />
        </div>
        {footerLinks.map((group) => (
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
          © {new Date().getFullYear()} Xinux hamjamiyati
        </p>
      </Row>
    </footer>
  );
}

export default Footer;
