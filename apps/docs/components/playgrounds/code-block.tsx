"use client";

import { useState } from "react";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockCode,
  CodeBlockContent,
  CodeBlockCopy,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@minthe-ui/ui/code-block";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

const SAMPLE = `const res = await fetch(url);
const page = await res.json();
console.log(page.title);`;

export function CodeBlockPlayground() {
  const [layout, setLayout] = useState<"default" | "inline">("default");
  const [scheme, setScheme] = useState<"auto" | "dark">("auto");
  const [title, setTitle] = useState(true);
  const [lineNumbers, setLineNumbers] = useState(true);

  const code = [
    'import { CodeBlock, CodeBlockActions, CodeBlockCode, CodeBlockContent, CodeBlockCopy, CodeBlockHeader, CodeBlockTitle } from "@minthe-ui/ui/code-block";',
    "",
    "const SAMPLE = `const res = await fetch(url);",
    "const page = await res.json();",
    "console.log(page.title);`;",
    "",
    "const FetchExample = () => (",
    "  <CodeBlock",
    '    className="w-full"',
    layout === "default" ? null : `    layout="${layout}"`,
    `    lineNumbers={${lineNumbers}}`,
    `    scheme="${scheme}"`,
    "  >",
    layout === "default" ? "    <CodeBlockHeader>" : null,
    title ? "      <CodeBlockTitle>fetch.ts</CodeBlockTitle>" : null,
    layout === "default" ? "      <CodeBlockActions>" : null,
    layout === "default" ? "        <CodeBlockCopy />" : null,
    layout === "default" ? "      </CodeBlockActions>" : null,
    layout === "default" ? "    </CodeBlockHeader>" : null,
    "    <CodeBlockContent>",
    '      <CodeBlockCode code={SAMPLE} language="ts" />',
    "    </CodeBlockContent>",
    layout === "inline" ? "    <CodeBlockActions>" : null,
    layout === "inline" ? "      <CodeBlockCopy />" : null,
    layout === "inline" ? "    </CodeBlockActions>" : null,
    "  </CodeBlock>",
    ");",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return (
    <PlaygroundPanel
      ariaLabel="Code block playground preview"
      code={code}
      preview={
        <CodeBlock
          className="w-full"
          layout={layout}
          lineNumbers={lineNumbers}
          scheme={scheme}
        >
          {layout === "default" ? (
            <CodeBlockHeader>
              {title ? <CodeBlockTitle>fetch.ts</CodeBlockTitle> : null}
              <CodeBlockActions>
                <CodeBlockCopy />
              </CodeBlockActions>
            </CodeBlockHeader>
          ) : null}
          <CodeBlockContent>
            <CodeBlockCode code={SAMPLE} language="ts" />
          </CodeBlockContent>
          {layout === "inline" ? (
            <CodeBlockActions>
              <CodeBlockCopy />
            </CodeBlockActions>
          ) : null}
        </CodeBlock>
      }
      controls={[
        {
          type: "segmented",
          label: "layout",
          value: layout,
          options: [
            { label: "default", value: "default" },
            { label: "inline", value: "inline" },
          ],
          onChange: (value) => setLayout(value as "default" | "inline"),
        },
        {
          type: "switch",
          label: "title",
          checked: title,
          onChange: setTitle,
        },
        {
          type: "switch",
          label: "lineNumbers",
          checked: lineNumbers,
          onChange: setLineNumbers,
        },
        {
          type: "segmented",
          label: "scheme",
          value: scheme,
          options: [
            { label: "auto", value: "auto" },
            { label: "dark", value: "dark" },
          ],
          onChange: (value) => setScheme(value as "auto" | "dark"),
        },
      ]}
    />
  );
}
