"use client"

import {
  Chart,
  ChartHeader,
  ChartSankey,
  ChartTitle,
  type ChartSankeyColumn,
  type ChartSankeyLink,
} from "@minthe/ui/chart"

const COLUMNS: ChartSankeyColumn[] = [
  {
    nodes: [
      { key: "home", label: "/" },
      { key: "quickstart", label: "/quickstart" },
    ],
  },
  {
    nodes: [
      { key: "install", label: "/install" },
      { key: "api", label: "/api-reference/introduction" },
    ],
  },
]

const LINKS: ChartSankeyLink[] = [
  { from: "home", to: "install", value: 4200 },
  { from: "home", to: "api", value: 2600 },
  { from: "quickstart", to: "install", value: 3100 },
]

export function ChartSankeyDemo() {
  return (
    <Chart className="w-full" columns={COLUMNS} links={LINKS}>
      <ChartHeader>
        <ChartTitle>Reader journey</ChartTitle>
      </ChartHeader>
      <ChartSankey aria-label="Reader journey" />
    </Chart>
  )
}
