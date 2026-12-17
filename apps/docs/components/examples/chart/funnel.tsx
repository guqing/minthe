"use client"

import {
  Chart,
  ChartFunnel,
  ChartHeader,
  ChartTitle,
  type ChartFunnelStage,
} from "@minthe/ui/chart"

const STAGES: ChartFunnelStage[] = [
  { key: "searched", label: "Searched", value: 9340 },
  { key: "clicked", label: "Clicked", value: 5120 },
  { key: "read", label: "Read", value: 4410 },
]

export function ChartFunnelDemo() {
  return (
    <Chart className="w-full" paletteIndex={1} stages={STAGES}>
      <ChartHeader>
        <ChartTitle>Search funnel</ChartTitle>
      </ChartHeader>
      <ChartFunnel aria-label="Search funnel" />
    </Chart>
  )
}
