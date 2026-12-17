"use client"

import { CodeBlock } from "@minthe/ui/code-block"

const basicCode = `import { Button } from "@minthe/ui/button"

export function PublishButton() {
  return (
    <Button variant="primary" size="base">
      Publish
    </Button>
  )
}`

const tabs = [
  {
    id: "app",
    label: "app.tsx",
    language: "tsx",
    code: basicCode,
  },
  {
    id: "css",
    label: "styles.css",
    language: "css",
    code: `.tray {
  border-radius: var(--radius-lg);
  background: var(--card);
}`,
  },
  {
    id: "install",
    label: "install.sh",
    language: "bash",
    code: `pnpm add @minthe/ui
pnpm dlx shadcn@latest add @minthe/code-block`,
  },
]

const longCode = Array.from(
  { length: 18 },
  (_, index) => `export const item${index + 1} = ${index + 1}`
).join("\n")

export function CodeBlockBasicDemo() {
  return (
    <CodeBlock
      title="publish-button.tsx"
      language="tsx"
      languages={["tsx", "bash", "json"]}
      code={basicCode}
    />
  )
}

export function CodeBlockTabsDemo() {
  return (
    <CodeBlock
      tabs={tabs}
      lineMarks={[3, 4]}
      showLanguageSelect
      showWrapToggle
    />
  )
}

export function CodeBlockCollapseDemo() {
  return (
    <CodeBlock
      title="long-file.ts"
      language="ts"
      code={longCode}
      collapsible
      defaultCollapsed
      maxLines={6}
      lineMarks={[2, 12]}
    />
  )
}
