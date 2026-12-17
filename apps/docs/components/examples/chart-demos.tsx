"use client"

import {
  Chart,
  ChartFunnel,
  ChartSankey,
  ChartTimeSeries,
} from "@minthe/ui/chart"

export function ChartTimeSeriesDemo() {
  return (
    <Chart title="Weekly traffic" description="Visits and signups over seven days">
      <ChartTimeSeries
        labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
        series={[
          { name: "Visits", data: [420, 510, 480, 690, 760, 540, 610] },
          { name: "Signups", data: [48, 72, 65, 110, 128, 84, 96], tone: 2 },
        ]}
        area
      />
    </Chart>
  )
}

export function ChartFunnelDemo() {
  return (
    <Chart title="Docs to paid conversion">
      <ChartFunnel
        stages={[
          { label: "Visited docs", value: 12800 },
          { label: "Started trial", value: 3200 },
          { label: "Activated", value: 1100 },
          { label: "Paid", value: 420 },
        ]}
      />
    </Chart>
  )
}

export function ChartSankeyDemo() {
  return (
    <Chart title="Where signups come from">
      <ChartSankey
        nodes={[
          { id: "docs", label: "Docs" },
          { id: "search", label: "Search" },
          { id: "referral", label: "Referral" },
          { id: "trial", label: "Trial" },
          { id: "paid", label: "Paid" },
        ]}
        links={[
          { source: "docs", target: "trial", value: 420 },
          { source: "search", target: "trial", value: 260 },
          { source: "referral", target: "trial", value: 140 },
          { source: "docs", target: "paid", value: 180 },
          { source: "search", target: "paid", value: 90 },
          { source: "trial", target: "paid", value: 300 },
        ]}
      />
    </Chart>
  )
}
