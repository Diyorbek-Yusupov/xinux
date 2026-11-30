import { createTheme } from "@uiw/codemirror-themes";
import { tags as t } from "@lezer/highlight";

export const xinuxTheme = createTheme({
  theme: "light",
  settings: {
    background: "var(--bg)",
    foreground: "var(--fg)",
    caret: "var(--accent)",
    selection: "color-mix(in srgb, var(--accent) 25%, transparent)",
    selectionMatch: "color-mix(in srgb, var(--accent) 15%, transparent)",
    lineHighlight: "var(--chip)",
    gutterBackground: "var(--bg)",
    gutterForeground: "var(--subtle)",
    gutterBorder: "transparent",
    fontFamily: "var(--font-plex-mono), ui-monospace, monospace",
  },
  styles: [
    { tag: [t.keyword, t.bool, t.null], color: "var(--tok-keyword)" },
    { tag: [t.string, t.special(t.string)], color: "var(--tok-string)" },
    { tag: t.number, color: "var(--tok-number)" },
    { tag: t.comment, color: "var(--tok-comment)", fontStyle: "italic" },
    { tag: [t.propertyName, t.attributeName], color: "var(--fg)" },
    {
      tag: [t.punctuation, t.bracket, t.separator, t.operator],
      color: "var(--tok-punct)",
    },
  ],
});
