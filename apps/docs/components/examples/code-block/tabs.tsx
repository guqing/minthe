"use client"

import { CodeBlock, type CodeBlockTab } from "@minthe/ui/code-block"

const TABS: CodeBlockTab[] = [
  {
    id: "app",
    label: "app.tsx",
    language: "tsx",
    code: `import { Button } from "@minthe/ui/button"

export function PublishButton() {
  return (
    <Button variant="primary" size="base">
      Publish
    </Button>
  )
}`,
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

export function CodeBlockTabsDemo() {
  return (
    <div className="w-full max-w-2xl">
      <CodeBlock
        tabs={TABS}
        lineMarks={[3, 4]}
        showLanguageSelect
        showWrapToggle
      />
    </div>
  )
}
