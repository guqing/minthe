"use client"

import { useState } from "react"
import { PlaygroundPanel } from "@/components/playground/playground-panel"
import { CodeBlock } from "@/components/code-block"

const samples: Record<string, { title: string; code: string }> = {
  tsx: {
    title: "publish-button.tsx",
    code: `import { Button } from "@minthe/ui/button"

export function PublishButton() {
  return (
    <Button variant="primary" size="base">
      Publish
    </Button>
  )
}`,
  },
  ts: {
    title: "theme.ts",
    code: `export const theme = {
  radius: "6px",
  colors: ["background", "foreground", "border"],
  fonts: ["Inter", "Paper Mono"],
}`,
  },
  bash: {
    title: "install.sh",
    code: `pnpm dlx shadcn@latest add @minthe/button
pnpm dlx shadcn@latest add @minthe/dialog
pnpm dlx shadcn@latest add @minthe/code-block
pnpm dlx shadcn@latest add @minthe/select`,
  },
  json: {
    title: "components.json",
    code: `{
  "style": "minthe",
  "rsc": true,
  "tsx": true,
  "aliases": {
    "components": "@/components",
    "ui": "@/components/ui"
  }
}`,
  },
  css: {
    title: "globals.css",
    code: `@import "tailwindcss";
@import "@minthe/theme/index.css";

:root {
  --radius: 6px;
}`,
  },
}

const languageOptions = [
  { label: "tsx", value: "tsx" },
  { label: "ts", value: "ts" },
  { label: "bash", value: "bash" },
  { label: "json", value: "json" },
  { label: "css", value: "css" },
]

function escapeTemplateLiteral(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${")
}

export function CodeBlockPlayground() {
  const [language, setLanguage] = useState("tsx")
  const [showTitle, setShowTitle] = useState(true)
  const [marks, setMarks] = useState(false)
  const [collapsible, setCollapsible] = useState(false)

  const sample = samples[language]
  const title = showTitle ? sample.title : undefined
  const code = [
    `const source = \`${escapeTemplateLiteral(sample.code)}\``,
    "",
    "<CodeBlock",
    `  language="${language}"`,
    title ? `  title="${title}"` : null,
    marks ? "  lineMarks={[2, 3]}" : null,
    collapsible ? "  collapsible" : null,
    collapsible ? "  defaultCollapsed" : null,
    "  code={source}",
    "/>",
  ]
    .filter((line): line is string => line !== null)
    .join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      previewClassName="items-stretch p-4 sm:p-6"
      preview={
        <CodeBlock
          key={`${language}-${showTitle}-${marks}-${collapsible}`}
          code={sample.code}
          language={language}
          title={title}
          lineMarks={marks ? [2, 3] : undefined}
          collapsible={collapsible}
          defaultCollapsed={collapsible}
        />
      }
      controls={[
        {
          type: "select",
          label: "language",
          value: language,
          options: languageOptions,
          onChange: setLanguage,
        },
        {
          type: "switch",
          label: "title",
          checked: showTitle,
          onChange: setShowTitle,
        },
        {
          type: "switch",
          label: "lineMarks",
          checked: marks,
          onChange: setMarks,
        },
        {
          type: "switch",
          label: "collapsible",
          checked: collapsible,
          onChange: setCollapsible,
        },
      ]}
    />
  )
}
