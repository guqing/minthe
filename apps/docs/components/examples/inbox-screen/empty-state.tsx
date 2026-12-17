"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { InboxEmptyState } from "@minthe/ui/blocks/inbox-screen"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"

export function InboxEmptyStateDemo() {
  const [preset, setPreset] = React.useState<string[]>(["inbox"])
  const isVerification = preset[0] === "verification"
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <SegmentedControl
        aria-label="Empty state preset"
        value={preset}
        onValueChange={(value) => {
          const next = Array.isArray(value) ? value[0] : value
          if (typeof next === "string" && next) setPreset([next])
        }}
      >
        <SegmentedControlItem value="inbox">Inbox</SegmentedControlItem>
        <SegmentedControlItem value="verification">
          Verification
        </SegmentedControlItem>
      </SegmentedControl>
      <div className="rounded-lg border border-border bg-card">
        {isVerification ? (
          <InboxEmptyState
            icon={<Check aria-hidden="true" />}
            title="No verification updates right now"
            description="Pages that need verification or have gone outdated will appear here."
          />
        ) : (
          <InboxEmptyState />
        )}
      </div>
    </div>
  )
}
