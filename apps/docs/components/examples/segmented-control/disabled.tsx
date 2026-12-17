"use client"

import { useState } from "react"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"

export function SegmentedControlDisabledDemo() {
  const [range, setRange] = useState("30d")

  return (
    <div className="flex flex-col items-start gap-2">
      <SegmentedControl
        value={[range]}
        onValueChange={(values) => {
          if (values[0]) setRange(values[0])
        }}
        aria-label="Date range"
      >
        <SegmentedControlItem value="7d">7 days</SegmentedControlItem>
        <SegmentedControlItem value="30d">30 days</SegmentedControlItem>
        <SegmentedControlItem value="90d">90 days</SegmentedControlItem>
        <SegmentedControlItem value="custom" disabled>
          Custom
        </SegmentedControlItem>
      </SegmentedControl>
      <span className="text-meta-sm text-muted-foreground">
        Showing the last {range}
      </span>
    </div>
  )
}
