import type { ReactNode } from "react"
import { cn } from "@minthe/ui/cn"
import { CodeBlock } from "@/components/code-block"

export function PreviewCard({
  children,
  code,
  language = "tsx",
  title,
  className,
  previewClassName,
  surface = "dotted",
}: {
  children: ReactNode
  code?: string
  language?: string
  title?: string
  className?: string
  previewClassName?: string
  surface?: "dotted" | "plain" | "card"
}) {
  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-2", className)}>
      <div className="rounded-lg bg-muted p-1">
        <figure
          data-slot="preview"
          className={cn(
            "flex min-h-[180px] w-full items-center justify-center rounded-md p-8",
            surface === "dotted" && "docs-dot-grid bg-background",
            surface === "plain" && "bg-background",
            surface === "card" && "bg-card shadow-weak",
            previewClassName
          )}
        >
          {children}
        </figure>
      </div>
      {code ? (
        <CodeBlock code={code} language={language} title={title} />
      ) : null}
    </div>
  )
}

export const ComponentPreview = PreviewCard
