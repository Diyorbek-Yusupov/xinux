import type { PageMapItem } from "nextra";

const replaceLang = (pageMap: PageMapItem[], lang: string): PageMapItem[] => {
  return pageMap.map((item) => {
    const result = Object.fromEntries(
      Object.entries(item).map(([key, value]) => [
        key,
        typeof value === "string" ? value.replace("[lang]", lang) : value,
      ]),
    );
    if ("children" in item) {
      result.children = replaceLang(item.children, lang);
    }
    return result as PageMapItem;
  });
};

export function localizePageMap(pageMap: PageMapItem[], lang: string) {
  const actualPageMap = pageMap.find((i) => "name" in i && i.name === "[lang]");
  if (!actualPageMap || !("children" in actualPageMap)) return pageMap;

  return replaceLang(actualPageMap.children, lang);
}
