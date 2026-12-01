import type { ReactNode } from "react";
import { Cells, HatchRow, PageTitle } from "@/components/Page";

interface Props {
  title: string;
  children: ReactNode;
}

export function LinkGroup({ title, children }: Props) {
  return (
    <Cells className="md:grid-cols-[300px_1fr]">
      <h2 className="px-6 py-6 text-base font-semibold sm:px-10">{title}</h2>
      <div className="px-6 sm:px-10">{children}</div>
    </Cells>
  );
}

export function LinkSection({ title, children }: Props) {
  return (
    <section>
      <PageTitle>{title}</PageTitle>
      {children}
      <HatchRow />
    </section>
  );
}
