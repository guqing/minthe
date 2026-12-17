"use client"

import { Chart, ChartFunnel } from "@minthe/ui/chart"

const STAGES = [
  { label: "Visited docs", value: 12800 },
  { label: "Started trial", value: 3200 },
  { label: "Activated", value: 1100 },
  { label: "Paid", value: 420 },
]

export function ChartConclusionInTitleDemo() {
  return (
    <div className="w-full max-w-xl">
      <Chart
        title="Docs readers convert to paid at 3%"
        description="Last 30 days"
      >
        <ChartFunnel stages={STAGES} />
      </Chart>
    </div>
  )
}
