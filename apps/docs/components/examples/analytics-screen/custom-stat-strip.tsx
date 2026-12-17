"use client"

import * as React from "react"
import { RefreshCw } from "lucide-react"
import { AnalyticsStatCard } from "@minthe/ui/blocks/analytics-screen"
import { Button } from "@minthe/ui/button"

export function AnalyticsCustomStatStripDemo() {
  const [run, setRun] = React.useState(1)
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-label text-foreground">Summary</h3>
        <Button
          variant="secondary"
          size="small"
          onClick={() => setRun((current) => current + 1)}
        >
          <RefreshCw aria-hidden="true" />
          Refresh
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border">
        <AnalyticsStatCard
          label="Views"
          value={4 + run}
          change={`${run * 10}%`}
          trend="up"
        />
        <AnalyticsStatCard
          label="Searches"
          value={run}
          change="0%"
          trend="neutral"
        />
        <AnalyticsStatCard
          label="Feedback"
          value={Math.max(0, 3 - run)}
          change="25%"
          trend="down"
        />
      </div>
    </div>
  )
}
