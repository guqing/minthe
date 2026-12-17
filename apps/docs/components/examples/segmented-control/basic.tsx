"use client"

import { useState } from "react"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"

const ranges = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
]

export function SegmentedControlBasicDemo() {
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
        {ranges.map((range) => (
          <SegmentedControlItem key={range.value} value={range.value}>
            {range.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <span className="text-meta-sm text-muted-foreground">
        Showing the last {range}
      </span>
    </div>
  )
}
