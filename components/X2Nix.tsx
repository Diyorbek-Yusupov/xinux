"use client";

import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import type { Extension } from "@codemirror/state";
import { StreamLanguage } from "@codemirror/language";
import { toml } from "@codemirror/legacy-modes/mode/toml";
import { yaml } from "@codemirror/lang-yaml";
import { json5 } from "codemirror-json5";
import { nix } from "@replit/codemirror-lang-nix";
import JSON5 from "json5";
import YAML from "yaml";
import { parse as parseToml, stringify as stringifyToml } from "smol-toml";
import { x2nix } from "@/lib/x2nix";
import { xinuxTheme } from "@/lib/codemirror-theme";
import type { ConverterType } from "@/data/utils";

const example = {
  bahrom: true,
  bobosher: { notes: 1 },
  shaxzod: ["qudratov", { telegram: "@shakhzodme" }],
};

interface Format {
  label: string;
  parse: (source: string) => unknown;
  example: string;
  language: Extension;
}

const formats: Record<ConverterType, Format> = {
  json: {
    label: "JSON",
    parse: (s) => JSON5.parse(s),
    example: JSON.stringify(example, null, 2),
    language: json5(),
  },
  toml: {
    label: "TOML",
    parse: parseToml,
    example: stringifyToml(example),
    language: StreamLanguage.define(toml),
  },
  yaml: {
    label: "YAML",
    parse: (s) => YAML.parse(s),
    example: YAML.stringify(example),
    language: yaml(),
  },
};

const nixLanguage = [nix()];

export default function X2Nix({ type }: { type: ConverterType }) {
  const format = formats[type];
  const [input, setInput] = useState(format.example);

  let output = "";
  let error: string | null = null;
  try {
    output = x2nix(format.parse(input));
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-[14px] bg-(--bg) md:grid-cols-2">
      <div className="min-w-0">
        <div className="flex h-11 items-center border-b border-(--line) px-5 font-mono text-[12.5px] text-(--subtle)">
          {format.label}:
        </div>
        <CodeMirror
          value={input}
          onChange={setInput}
          extensions={[format.language]}
          theme={xinuxTheme}
          height="420px"
        />
      </div>
      <div className="min-w-0 border-t border-(--line) md:border-l md:border-t-0">
        <div className="flex h-11 items-center border-b border-(--line) px-5 font-mono text-[12.5px] text-(--subtle)">
          Nix:
        </div>
        {error ? (
          <pre className="h-105 overflow-auto px-5 py-4 font-mono text-sm dark:text-red-400 text-red-700">
            {error}
          </pre>
        ) : (
          <CodeMirror
            value={output}
            readOnly
            editable={false}
            extensions={nixLanguage}
            theme={xinuxTheme}
            height="420px"
          />
        )}
      </div>
    </div>
  );
}
