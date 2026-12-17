"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import { Chart, ChartFunnel } from "@minthe/ui/chart"

const FUNNELS = {
  weekly: [
    { label: "Visited docs", value: 3200 },
    { label: "Started trial", value: 820 },
    { label: "Activated", value: 290 },
    { label: "Paid", value: 112 },
  ],
  monthly: [
    { label: "Visited docs", value: 12800 },
    { label: "Started trial", value: 3200 },
    { label: "Activated", value: 1100 },
    { label: "Paid", value: 420 },
  ],
}

type Period = keyof typeof FUNNELS

export function ChartFunnelDemo() {
  const [period, setPeriod] = useState<Period>("monthly")

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button
          variant={period === "weekly" ? "primary" : "secondary"}
          size="small"
          onClick={() => setPeriod("weekly")}
        >
          Last 7 days
        </Button>
        <Button
          variant={period === "monthly" ? "primary" : "secondary"}
          size="small"
          onClick={() => setPeriod("monthly")}
        >
          Last 30 days
        </Button>
      </div>
      <Chart
        title="Docs to paid conversion"
        description={period === "weekly" ? "Last 7 days" : "Last 30 days"}
      >
        <ChartFunnel stages={FUNNELS[period]} />
      </Chart>
    </div>
  )
}
