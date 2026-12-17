"use client"

import { useState } from "react"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"

export function SegmentedControlMultipleDemo() {
  const [filters, setFilters] = useState<string[]>(["inbox"])

  return (
    <div className="flex flex-col items-start gap-2">
      <SegmentedControl
        multiple
        value={filters}
        onValueChange={setFilters}
        aria-label="Mail filters"
      >
        <SegmentedControlItem value="inbox">Inbox</SegmentedControlItem>
        <SegmentedControlItem value="starred">Starred</SegmentedControlItem>
        <SegmentedControlItem value="mentions">Mentions</SegmentedControlItem>
      </SegmentedControl>
      <span className="text-meta-sm text-muted-foreground">
        Filters: {filters.length > 0 ? filters.join(", ") : "none"}
      </span>
    </div>
  )
}
