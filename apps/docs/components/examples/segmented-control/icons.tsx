"use client"

import { useState } from "react"
import { Calendar, LayoutGrid, List } from "lucide-react"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"

export function SegmentedControlIconsDemo() {
  const [mode, setMode] = useState("grid")

  return (
    <div className="flex flex-col items-start gap-2">
      <SegmentedControl
        value={[mode]}
        onValueChange={(values) => {
          if (values[0]) setMode(values[0])
        }}
        aria-label="View mode"
      >
        <SegmentedControlItem value="list">
          <List aria-hidden="true" className="size-4" />
          List
        </SegmentedControlItem>
        <SegmentedControlItem value="grid">
          <LayoutGrid aria-hidden="true" className="size-4" />
          Grid
        </SegmentedControlItem>
        <SegmentedControlItem value="calendar">
          <Calendar aria-hidden="true" className="size-4" />
          Calendar
        </SegmentedControlItem>
      </SegmentedControl>
      <span className="text-meta-sm text-muted-foreground">
        View: {mode}
      </span>
    </div>
  )
}
