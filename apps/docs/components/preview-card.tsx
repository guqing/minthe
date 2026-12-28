import type { ReactNode } from "react"
import { cn } from "@minthe-ui/ui/cn"
import { CodeBlock } from "@/components/code-block"

const previewFigureClass =
  "@container relative z-1 flex items-center-safe justify-center-safe overflow-auto rounded-6 bg-surface-main-surface-0 bg-size-[16px_16px] bg-repeat-round p-8 shadow-weak-no-inset after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-(--shadow-part-inset) print:break-inside-avoid print:overflow-visible forced-colors:border"

export function PreviewCard({
  children,
  code,
  language = "tsx",
  title,
  className,
  previewClassName,
  surface = "dotted",
  ariaLabel,
}: {
  children: ReactNode
  code?: string
  language?: string
  title?: string
  className?: string
  previewClassName?: string
  surface?: "dotted" | "plain" | "card"
  ariaLabel?: string
}) {
  const codeAriaLabel = ariaLabel
    ? `${ariaLabel.replace(/ (?:demo|preview)$/u, "")} code`
    : title
      ? `${title} code`
      : undefined

  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col gap-1 rounded-8 bg-surface-main-surface-sunken-1 p-1",
        className
      )}
    >
      <figure
        data-slot="preview"
        data-stage=""
        aria-label={ariaLabel ?? (title ? `${title} demo` : "Component preview")}
        className={cn(
          previewFigureClass,
          "min-h-75",
          surface === "dotted" &&
            "bg-[radial-gradient(circle,var(--gray-6)_0.75px,transparent_0.75px)]",
          surface === "plain" && "bg-none",
          surface === "card" && "bg-surface-main-surface-1",
          previewClassName
        )}
      >
        {children}
      </figure>
      {code ? (
        <CodeBlock
          className="-m-1 max-w-none"
          code={code}
          language={language}
          title={title}
          collapsible
          // The reference collapses only snippets longer than 14 lines;
          // 11–14 line examples render in full.
          collapseAfter={14}
          maxLines={10}
          showCopy={false}
          aria-label={codeAriaLabel}
        />
      ) : null}
    </div>
  )
}

export const ComponentPreview = PreviewCard
