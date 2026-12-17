"use client"

import * as React from "react"
import { Bell } from "lucide-react"
import { TrialBar } from "@minthe/ui/blocks/trial-bar"
import { Button } from "@minthe/ui/button"

export function TrialBarControlledDemo() {
  const [visible, setVisible] = React.useState(true)
  const [events, setEvents] = React.useState("None")

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="overflow-hidden rounded-lg border border-border">
        <TrialBar
          icon={<Bell />}
          message="Two days left in your trial."
          actionLabel="View plans"
          dismissLabel="Hide"
          visible={visible}
          onVisibleChange={(next) => {
            setVisible(next)
            setEvents(`visible: ${next ? "true" : "false"}`)
          }}
          onExplorePlans={() => setEvents("explore plans")}
          onDismiss={() => setEvents("dismiss clicked")}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          size="small"
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? "Hide via state" : "Show via state"}
        </Button>
        <span className="text-meta-sm text-muted-foreground">
          Event: {events}
        </span>
      </div>
    </div>
  )
}
