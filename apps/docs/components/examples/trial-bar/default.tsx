"use client"

import * as React from "react"
import { TrialBar } from "@minthe/ui/blocks/trial-bar"
import { Button } from "@minthe/ui/button"

export function TrialBarDefaultDemo() {
  const [visible, setVisible] = React.useState(true)
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      {visible ? (
        <div className="overflow-hidden rounded-lg border border-border">
          <TrialBar
            visible={visible}
            onVisibleChange={(next) => {
              setVisible(next)
              setLastAction(next ? "restored" : "dismissed")
            }}
            onExplorePlans={() => setLastAction("explore plans")}
          />
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
          <span className="text-body text-muted-foreground">
            Trial bar dismissed.
          </span>
          <Button
            variant="secondary"
            size="small"
            onClick={() => {
              setVisible(true)
              setLastAction("restored")
            }}
          >
            Restore
          </Button>
        </div>
      )}
      <p className="text-meta-sm text-muted-foreground">
        Last action: {lastAction}
      </p>
    </div>
  )
}
