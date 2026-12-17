import * as React from "react"
import { cn } from "@/lib/cn"

export interface ConditionalContentProps extends React.ComponentProps<"div"> {
  label?: React.ReactNode
  audience?: React.ReactNode
}

function ConditionalContent({
  className,
  label = "Conditional content",
  audience,
  style,
  children,
  ...props
}: ConditionalContentProps) {
  const hasHeader =
    (label !== null && label !== undefined) ||
    (audience !== null && audience !== undefined)

  return (
    <div
      role="note"
      data-slot="conditional-content"
      style={{
        backgroundImage:
          "repeating-linear-gradient(-45deg, var(--muted) 0 6px, var(--surface-sunken) 6px 12px)",
        ...style,
      }}
      className={cn(
        "rounded-lg border border-border p-3 text-body text-foreground",
        className
      )}
      {...props}
    >
      {hasHeader ? (
        <div
          data-slot="conditional-content-header"
          className="mb-2 flex flex-wrap items-center gap-2 text-meta text-muted-foreground"
        >
          {label !== null && label !== undefined ? (
            <span
              data-slot="conditional-content-label"
              className="inline-flex items-center gap-1.5"
            >
              {label}
            </span>
          ) : null}
          {audience !== null && audience !== undefined ? (
            <span
              data-slot="conditional-content-audience"
              className="inline-flex h-5 items-center rounded-sm border border-border bg-card px-1.5 text-meta-sm text-foreground shadow-weak"
            >
              {audience}
            </span>
          ) : null}
        </div>
      ) : null}
      <div data-slot="conditional-content-body" className="text-body text-foreground">
        {children}
      </div>
    </div>
  )
}

export { ConditionalContent }
