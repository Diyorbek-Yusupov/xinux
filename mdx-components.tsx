import { useMDXComponents as getDocsMDXComponents } from "nextra-theme-docs";
import type { MDXComponents } from "nextra/mdx-components";
import LocaleAnchor from "@/components/LocaleAnchor";

const docsComponents = getDocsMDXComponents();

export function useMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...docsComponents,
    a: (props) => (
      <LocaleAnchor
        className="x:focus-visible:nextra-focus x:text-primary-600 x:underline x:hover:no-underline x:decoration-from-font x:[text-underline-position:from-font]"
        {...props}
      />
    ),
    ...components,
  };
}
