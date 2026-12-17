"use client"

import { useEffect, useRef } from "react"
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

function useScrollableRegionFocus(
  rootRef: React.RefObject<HTMLDivElement | null>,
  label: string
) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    let frame = 0
    const sync = () => {
      frame = 0
      const regions = root.querySelectorAll<HTMLElement>(
        '[data-slot="code-block-scroll"]'
      )
      for (const region of regions) {
        const scrollable =
          region.scrollWidth > region.clientWidth + 1 ||
          region.scrollHeight > region.clientHeight + 1
        if (scrollable) {
          if (region.getAttribute("tabindex") !== "0") {
            region.setAttribute("tabindex", "0")
          }
          if (region.getAttribute("role") !== "region") {
            region.setAttribute("role", "region")
          }
          if (region.getAttribute("aria-label") !== label) {
            region.setAttribute("aria-label", label)
          }
          if (!region.hasAttribute("data-scrollable")) {
            region.setAttribute("data-scrollable", "")
          }
        } else {
          if (region.hasAttribute("tabindex")) region.removeAttribute("tabindex")
          if (region.getAttribute("role") === "region") {
            region.removeAttribute("role")
          }
          if (region.getAttribute("aria-label") === label) {
            region.removeAttribute("aria-label")
          }
          if (region.hasAttribute("data-scrollable")) {
            region.removeAttribute("data-scrollable")
          }
        }
      }
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(sync)
    }

    sync()
    const observer = new MutationObserver(schedule)
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class", "data-collapsed"],
    })
    const resizeObserver = new ResizeObserver(schedule)
    resizeObserver.observe(root)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
    }
  }, [rootRef, label])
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
  "aria-label": ariaLabel,
  ...props
}: DocsCodeBlockProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const lineCount = Math.max(
    1,
    ...(tabs?.length
      ? tabs.map((tab) => tab.code.split("\n").length)
      : [code.split("\n").length])
  )
  const shouldCollapse = collapsible && lineCount > maxLines
  const regionLabel = ariaLabel ?? title ?? `${language} code`

  useScrollableRegionFocus(rootRef, regionLabel)

  return (
    <div
      ref={rootRef}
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
        aria-label={ariaLabel}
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
