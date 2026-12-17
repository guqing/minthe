"use client"

import { Chart, ChartTimeSeries } from "@minthe/ui/chart"

export function ChartEmptyStateDemo() {
  return (
    <div className="w-full max-w-xl">
      <Chart title="Traffic" description="No visits recorded yet">
        <ChartTimeSeries
          labels={[]}
          series={[]}
          emptyText="Traffic appears after the first deploy."
        />
      </Chart>
    </div>
  )
}
