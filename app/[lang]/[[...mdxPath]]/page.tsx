import type { Metadata } from "next";
import { generateStaticParamsFor, importPage } from "nextra/pages";
import { useMDXComponents as getMDXComponents } from "@/mdx-components";

type Props = {
  params: Promise<{ lang: string; mdxPath?: string[] }>;
};

export const generateStaticParams = generateStaticParamsFor("mdxPath");

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, mdxPath } = await params;
  const { metadata } = await importPage(mdxPath, lang);
  return metadata;
}

const Wrapper = getMDXComponents().wrapper!;

export default async function Page(props: Props) {
  const params = await props.params;
  const {
    default: MDXContent,
    toc,
    metadata,
    sourceCode,
  } = await importPage(params.mdxPath, params.lang);

  const content = <MDXContent {...props} params={params} />;

  if ("fullWidth" in metadata && metadata.fullWidth) return content;

  return (
    <Wrapper toc={toc} metadata={metadata} sourceCode={sourceCode}>
      {content}
    </Wrapper>
  );
}
