"use client"

import {
  Chart,
  ChartHeader,
  ChartLegend,
  ChartLines,
  ChartTitle,
  type ChartSeries,
  type ChartStackedDatum,
} from "@minthe/ui/chart"

const SERIES: ChartSeries[] = [
  { key: "guides", label: "Guides" },
  { key: "api", label: "API" },
]

const DATA: ChartStackedDatum[] = [
  { date: "2026-11-25", values: { api: 2984, guides: 4139 } },
  { date: "2026-11-26", values: { api: 3223, guides: 4447 } },
  { date: "2026-11-27", values: { api: 3242, guides: 4515 } },
  { date: "2026-11-28", values: { api: 1466, guides: 2478 } },
  { date: "2026-11-29", values: { api: 1468, guides: 2604 } },
  { date: "2026-11-30", values: { api: 3158, guides: 4364 } },
  { date: "2026-12-01", values: { api: 3083, guides: 4573 } },
]

export function ChartLinesDemo() {
  return (
    <Chart
      className="w-full"
      data={DATA}
      palette="related"
      paletteIndex={3}
      series={SERIES}
    >
      <ChartHeader>
        <ChartTitle>Page views</ChartTitle>
      </ChartHeader>
      <ChartLines />
      <ChartLegend />
    </Chart>
  )
}
