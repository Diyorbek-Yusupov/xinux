import type { ReactNode } from "react";
import { ArrowRightIcon } from "nextra/icons";
import LocaleAnchor from "./LocaleAnchor";

interface RowProps {
  children?: ReactNode;
  className?: string;
  innerClassName?: string;
}
export function Row({
  children,
  className = "",
  innerClassName = "",
}: RowProps) {
  return (
    <div className={`border-b border-(--line) ${className}`}>
      <div className={`wrap ${innerClassName}`}>{children}</div>
    </div>
  );
}

export function HatchRow() {
  return <Row innerClassName="hatch h-10" />;
}

interface PageTitleProps {
  children: ReactNode;
  className?: string;
}
export function PageTitle({
  children,
  className = "text-4xl sm:text-5xl",
}: PageTitleProps) {
  return (
    <>
      <Row innerClassName="h-12 sm:h-16" />
      <Row innerClassName="px-6 py-1.5 sm:px-10">
        <h1 className={`leading-none font-medium text-balance ${className}`}>
          {children}
        </h1>
      </Row>
    </>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <Row innerClassName="px-6 py-7 sm:px-10">
      <div className="prose-text flex max-w-180 flex-col gap-5 text-[17px] leading-[1.7] text-(--muted)">
        {children}
      </div>
    </Row>
  );
}

export function Cells({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Row
      innerClassName={`grid grid-cols-1 gap-px *:outline *:outline-(--line) ${className}`}
    >
      {children}
    </Row>
  );
}

export interface LinkCardItem {
  title: string;
  href: string;
}
interface LinkCardsProps {
  items: LinkCardItem[];
  className?: string;
}
export function LinkCards({
  items,
  className = "md:grid-cols-3",
}: LinkCardsProps) {
  return (
    <Cells className={className}>
      {items.map((item) => (
        <LocaleAnchor
          key={item.href}
          href={item.href}
          className="group flex items-center justify-between gap-4 px-6 py-7 sm:px-10"
        >
          <span className="text-lg font-medium">{item.title}</span>
          <ArrowRightIcon className="size-4.5 shrink-0 text-(--subtle) transition-transform group-hover:translate-x-1 group-hover:text-(--fg)" />
        </LocaleAnchor>
      ))}
    </Cells>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Row innerClassName="px-6 pb-6 pt-12 sm:px-10">
      <h2 className="text-[32px] leading-[1.05] font-medium tracking-[-0.035em]">
        {children}
      </h2>
    </Row>
  );
}
