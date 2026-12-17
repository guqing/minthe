"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import { Chart, ChartTimeSeries } from "@minthe/ui/chart"

const RANGES = {
  week: {
    description: "Visits and signups over the last seven days",
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    visits: [420, 510, 480, 690, 760, 540, 610],
    signups: [48, 72, 65, 110, 128, 84, 96],
  },
  month: {
    description: "Visits and signups over the last five weeks",
    labels: ["W1", "W2", "W3", "W4", "W5"],
    visits: [2600, 3120, 2890, 3840, 4210],
    signups: [310, 402, 368, 514, 596],
  },
}

type Range = keyof typeof RANGES

export function ChartTimeSeriesDemo() {
  const [range, setRange] = useState<Range>("week")
  const data = RANGES[range]

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button
          variant={range === "week" ? "primary" : "secondary"}
          size="small"
          onClick={() => setRange("week")}
        >
          This week
        </Button>
        <Button
          variant={range === "month" ? "primary" : "secondary"}
          size="small"
          onClick={() => setRange("month")}
        >
          Last 5 weeks
        </Button>
      </div>
      <Chart title="Traffic" description={data.description}>
        <ChartTimeSeries
          labels={data.labels}
          series={[
            { name: "Visits", data: data.visits },
            { name: "Signups", data: data.signups, tone: 2 },
          ]}
          area
        />
      </Chart>
    </div>
  )
}
