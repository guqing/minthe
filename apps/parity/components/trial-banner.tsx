"use client"

import { useState } from "react"
import { LayoutPanelTop, X } from "lucide-react"
import { Button } from "@minthe-ui/ui/button"

export function TrialBanner({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <div
      data-testid="trial-banner"
      className="flex min-h-12 shrink-0 items-center gap-3 border-b border-border bg-card px-4 py-2.5"
    >
      <span
        className="flex size-4 shrink-0 items-center justify-center text-icon"
        aria-hidden="true"
      >
        <LayoutPanelTop className="size-4" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-body-lg-strong text-foreground">{title}</p>
        {description ? (
          <p className="text-body-lg text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <Button variant="primary" size="small" className="shrink-0">
        Explore plans
      </Button>
      <Button
        variant="ghost"
        size="small"
        shape="square"
        aria-label="Dismiss"
        className="shrink-0"
        onClick={() => setVisible(false)}
      >
        <X aria-hidden="true" />
      </Button>
    </div>
  )
}
