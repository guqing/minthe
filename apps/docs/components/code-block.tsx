"use client"

import type { CodeBlockTab } from "@minthe/ui/code-block"
import { CodeBlock as UICodeBlock } from "@minthe/ui/code-block"
import { cn } from "@minthe/ui/cn"

export type { CodeBlockTab }

export type DocsCodeBlockProps = {
  code?: string
  tabs?: CodeBlockTab[]
  language?: string
  title?: string
  lineNumbers?: boolean
  collapsible?: boolean
  maxLines?: number
  defaultCollapsed?: boolean
  lineMarks?: number[]
  showCopy?: boolean
  showWrapToggle?: boolean
  className?: string
  "aria-label"?: string
}

export function CodeBlock({
  code = "",
  tabs,
  language = "tsx",
  title,
  lineNumbers = true,
  collapsible = true,
  maxLines = 12,
  defaultCollapsed,
  className,
  ...props
}: DocsCodeBlockProps) {
  const lineCount = Math.max(
    1,
    ...(tabs?.length
      ? tabs.map((tab) => tab.code.split("\n").length)
      : [code.split("\n").length])
  )
  const shouldCollapse = collapsible && lineCount > maxLines

  return (
    <div
      className={cn(
        "docs-code-block w-full min-w-0",
        lineNumbers && "docs-code-numbers",
        className
      )}
    >
      <UICodeBlock
        code={code}
        tabs={tabs}
        language={language}
        title={title}
        collapsible={collapsible}
        maxLines={maxLines}
        defaultCollapsed={defaultCollapsed ?? shouldCollapse}
        showWrapToggle={false}
        {...props}
      />
    </div>
  )
}

export function CodeTabs({
  tabs,
  ...props
}: Omit<DocsCodeBlockProps, "code" | "tabs"> & { tabs: CodeBlockTab[] }) {
  return <CodeBlock tabs={tabs} {...props} />
}

export function InstallCommand({
  slug,
  command,
  className,
}: {
  slug: string
  command?: string
  className?: string
}) {
  const tabs: CodeBlockTab[] = command
    ? [{ id: "install", label: "Install", language: "bash", code: command }]
    : [
        {
          id: "pnpm",
          label: "pnpm",
          language: "bash",
          code: `pnpm dlx shadcn@latest add @minthe/${slug}`,
        },
        {
          id: "npm",
          label: "npm",
          language: "bash",
          code: `npx shadcn@latest add @minthe/${slug}`,
        },
        {
          id: "yarn",
          label: "yarn",
          language: "bash",
          code: `yarn dlx shadcn@latest add @minthe/${slug}`,
        },
        {
          id: "bun",
          label: "bun",
          language: "bash",
          code: `bunx shadcn@latest add @minthe/${slug}`,
        },
      ]

  return (
    <CodeBlock
      className={className}
      tabs={tabs}
      language="bash"
      collapsible={false}
    />
  )
}
