"use client"

import * as React from "react"
import { TrialBar } from "@minthe/ui/blocks/trial-bar"
import { Button } from "@minthe/ui/button"

export function TrialBarDemo() {
  const [visible, setVisible] = React.useState(true)
  const [explored, setExplored] = React.useState(false)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      {visible ? (
        <div className="overflow-hidden rounded-lg border border-border">
          <TrialBar
            onExplorePlans={() => setExplored(true)}
            onDismiss={() => setVisible(false)}
          />
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4 text-body text-muted-foreground">
          <span>Trial bar dismissed.</span>
          <Button
            variant="secondary"
            size="small"
            onClick={() => setVisible(true)}
          >
            Restore
          </Button>
        </div>
      )}
      <p className="text-meta-sm text-muted-foreground">
        {explored ? "Explore plans clicked." : "Explore plans has not been clicked yet."}
      </p>
    </div>
  )
}

export function TrialBarCustomDemo() {
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-border">
      <TrialBar
        message="Your trial ends in 3 days. Compare plans to keep your docs online."
        actionLabel="Compare plans"
        dismissLabel="Not now"
      />
    </div>
  )
}
