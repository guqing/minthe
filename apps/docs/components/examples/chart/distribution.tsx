"use client"

import {
  Chart,
  ChartDistribution,
  ChartHeader,
  ChartLegend,
  ChartTitle,
  type ChartSeries,
  type ChartStackedDatum,
} from "@minthe/ui/chart"

const SERIES: ChartSeries[] = [
  { key: "assistant", label: "Assistant" },
  { key: "agent", label: "Agent" },
]

const DATA: ChartStackedDatum[] = [
  { date: "2026-11-30", values: { agent: 4500, assistant: 12_900 } },
  { date: "2026-12-01", values: { agent: 5400, assistant: 12_100 } },
]

export function ChartDistributionDemo() {
  return (
    <Chart className="w-full" data={DATA} series={SERIES}>
      <ChartHeader>
        <ChartTitle>Requests</ChartTitle>
      </ChartHeader>
      <ChartDistribution />
      <ChartLegend />
    </Chart>
  )
}
