export type ConverterType = "json" | "toml" | "yaml";

export interface Util {
  slug: string;
  type: ConverterType;
  card: string;
  title: string;
}

export const utils: Util[] = [
  { slug: "json2nix", type: "json", card: "JSON", title: "JSON -> Nix" },
  { slug: "toml2nix", type: "toml", card: "TOML", title: "TOML -> Nix" },
  { slug: "yaml2nix", type: "yaml", card: "YAML", title: "YAML -> Nix" },
];
