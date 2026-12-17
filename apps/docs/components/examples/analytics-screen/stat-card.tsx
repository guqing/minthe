"use client"

import * as React from "react"
import {
  AnalyticsEmptyState,
  AnalyticsStatCard,
} from "@minthe/ui/blocks/analytics-screen"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"

export function AnalyticsStatCardDemo() {
  const [range, setRange] = React.useState<string[]>(["month"])
  const isWeek = range[0] === "week"

  return (
    <div className="flex max-w-xl flex-col gap-3">
      <SegmentedControl
        aria-label="Date range"
        value={range}
        onValueChange={(value) => {
          const next = Array.isArray(value) ? value[0] : value
          if (typeof next === "string" && next) setRange([next])
        }}
      >
        <SegmentedControlItem value="week">Last 7 days</SegmentedControlItem>
        <SegmentedControlItem value="month">Last 30 days</SegmentedControlItem>
      </SegmentedControl>
      {isWeek ? (
        <AnalyticsEmptyState
          title="No traffic in this range"
          description="Try a longer date range to see stats."
        />
      ) : (
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border">
          <AnalyticsStatCard label="Views" value="4" change="100%" trend="up" />
          <AnalyticsStatCard
            label="Assistant"
            value="0"
            change="0%"
            trend="neutral"
          />
          <AnalyticsStatCard
            label="Bounces"
            value="1"
            change="50%"
            trend="down"
          />
        </div>
      )}
    </div>
  )
}
