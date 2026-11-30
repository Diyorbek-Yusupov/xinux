export function x2nix(data: unknown, d = 0): string {
  const lines: string[] = [];
  const indent = (n: number): string => "  ".repeat(n);

  if (data === null) return "null";

  if (Array.isArray(data)) {
    lines.push("[");
    for (const item of data)
      lines.push(`${indent(d + 1)}${x2nix(item, d + 1)}`);
    lines.push(`${indent(d)}]`);
    return lines.join("\n");
  }

  if (typeof data === "object") {
    lines.push("{");
    for (const [k, v] of Object.entries(data)) {
      const key = /^[a-zA-Z_][a-zA-Z0-9_'-]*$/.test(k) ? k : `"${k}"`;
      lines.push(`${indent(d + 1)}${key} = ${x2nix(v, d + 1)};`);
    }
    lines.push(`${indent(d)}}`);
    return lines.join("\n");
  }

  if (typeof data === "string")
    return `"${data.replaceAll('"', '\\"').replaceAll("${", "$\\{")}"`;

  if (typeof data === "number" || typeof data === "boolean")
    return String(data);

  return `"UNSUPPORTED"`;
}
