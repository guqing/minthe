"use client"

import * as React from "react"
import { FlaskConical } from "lucide-react"
import { TrialBar } from "@minthe/ui/blocks/trial-bar"
import { Button } from "@minthe/ui/button"

export function TrialBarCustomDemo() {
  const [visible, setVisible] = React.useState(true)
  const [status, setStatus] = React.useState("Ready")

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      {visible ? (
        <div className="overflow-hidden rounded-lg border border-border">
          <TrialBar
            icon={<FlaskConical />}
            message="Your trial ends in 3 days. Compare plans to keep your docs online."
            actionLabel="Compare plans"
            dismissLabel="Not now"
            ariaLabel="Trial ending soon"
            onExplorePlans={() => setStatus("Compare plans opened")}
            onDismiss={() => {
              setVisible(false)
              setStatus("Dismissed with Not now")
            }}
          />
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
          <span className="text-body text-muted-foreground">
            Custom trial bar dismissed.
          </span>
          <Button
            variant="secondary"
            size="small"
            onClick={() => {
              setVisible(true)
              setStatus("Restored")
            }}
          >
            Show again
          </Button>
        </div>
      )}
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
