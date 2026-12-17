"use client"

import * as React from "react"
import { AnalyticsScreen } from "@minthe/ui/blocks/analytics-screen"

export function AnalyticsExportFiltersDemo() {
  const [lastExport, setLastExport] = React.useState("No export run yet.")
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[620px] overflow-hidden rounded-lg border border-border">
        <AnalyticsScreen
          onExport={({ page, dateRange }) =>
            setLastExport(`Exported page "${page}" for ${dateRange}`)
          }
        />
      </div>
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {lastExport}
      </p>
    </div>
  )
}
