import * as React from "react"
import { cn } from "@/lib/cn"

export interface MiddleTruncationProps
  extends Omit<React.ComponentProps<"span">, "children"> {
  value: string
  start?: number
  end?: number
  ellipsis?: string
}

function MiddleTruncation({
  value,
  start = 8,
  end = 8,
  ellipsis = "…",
  title,
  className,
  ...props
}: MiddleTruncationProps) {
  const safeStart = Math.max(0, Math.floor(start))
  const safeEnd = Math.max(0, Math.floor(end))
  const shouldTruncate = value.length > safeStart + safeEnd + ellipsis.length
  const displayValue = shouldTruncate
    ? `${value.slice(0, safeStart)}${ellipsis}${
        safeEnd > 0 ? value.slice(-safeEnd) : ""
      }`
    : value

  return (
    <span
      data-slot="middle-truncation"
      data-component="middle-truncation"
      data-truncated={shouldTruncate ? "" : undefined}
      title={title ?? (shouldTruncate ? value : undefined)}
      className={cn(
        "inline-block max-w-full align-bottom whitespace-nowrap",
        className
      )}
      {...props}
    >
      {displayValue}
    </span>
  )
}

export { MiddleTruncation }
