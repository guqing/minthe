"use client"

import * as React from "react"
import { SiteConfigScreen } from "@minthe/ui/blocks/site-config-screen"

export function SiteConfigScreenDemo() {
  const [status, setStatus] = React.useState(
    "Edit a field to see live updates."
  )
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[620px] overflow-hidden rounded-lg border border-border">
        <SiteConfigScreen
          defaultSection="general"
          onSectionChange={(section) => setStatus(`Section: ${section}`)}
          onSourceModeChange={(sourceMode) =>
            setStatus(`Source mode: ${sourceMode ? "on" : "off"}`)
          }
          onChange={(value) =>
            setStatus(`Configuration updated: ${value.name}`)
          }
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
