"use client"

import * as React from "react"
import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/cn"

export type TrialBarProps = {
  message?: React.ReactNode
  actionLabel?: string
  dismissLabel?: string
  icon?: React.ReactNode
  onExplorePlans?: () => void
  onDismiss?: () => void
  visible?: boolean
  defaultVisible?: boolean
  onVisibleChange?: (visible: boolean) => void
  ariaLabel?: string
  className?: string
}

function TrialBar({
  message = "You're on a trial. Explore plans to keep publishing.",
  actionLabel = "Explore plans",
  dismissLabel = "Dismiss",
  icon,
  onExplorePlans,
  onDismiss,
  visible,
  defaultVisible = true,
  onVisibleChange,
  ariaLabel = "Trial",
  className,
}: TrialBarProps) {
  const [internalVisible, setInternalVisible] = React.useState(defaultVisible)
  const isVisible = visible ?? internalVisible

  const setVisible = (next: boolean) => {
    if (visible === undefined) setInternalVisible(next)
    onVisibleChange?.(next)
  }

  if (!isVisible) return null

  return (
    <div
      data-slot="trial-bar"
      data-component="trial-bar"
      role="region"
      aria-label={ariaLabel}
      className={cn(
        "flex min-h-10 w-full shrink-0 items-center gap-3 border-b border-border bg-card px-4 py-1.5",
        className
      )}
    >
      <span
        className="shrink-0 text-icon [&_svg]:size-4"
        aria-hidden="true"
      >
        {icon ?? <Sparkles />}
      </span>
      <p className="min-w-0 flex-1 text-body text-muted-foreground">
        {message}
      </p>
      <div className="flex shrink-0 items-center gap-1.5">
        <Button
          type="button"
          variant="secondary"
          size="small"
          onClick={() => onExplorePlans?.()}
        >
          {actionLabel}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="small"
          onClick={() => {
            setVisible(false)
            onDismiss?.()
          }}
        >
          {dismissLabel}
        </Button>
      </div>
    </div>
  )
}

export { TrialBar }
