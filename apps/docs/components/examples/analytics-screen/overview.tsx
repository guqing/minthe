"use client"

import * as React from "react"
import { AnalyticsScreen } from "@minthe/ui/blocks/analytics-screen"

export function AnalyticsOverviewDemo() {
  const [status, setStatus] = React.useState(
    "Interact with the screen to see callbacks."
  )
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[620px] overflow-hidden rounded-lg border border-border">
        <AnalyticsScreen
          onSectionChange={(section) => setStatus(`Section: ${section}`)}
          onPageFilterChange={(page) => setStatus(`Page filter: ${page}`)}
          onDateRangeChange={(range) => setStatus(`Date range: ${range}`)}
          onExport={({ page, dateRange }) =>
            setStatus(`CSV export started for ${page} · ${dateRange}`)
          }
          onSetupRouting={() => setStatus("Routing setup requested")}
        />
      </div>
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {status}
      </p>
    </div>
  )
}
