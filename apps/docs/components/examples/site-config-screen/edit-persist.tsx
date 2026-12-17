"use client"

import * as React from "react"
import { SiteConfigScreen } from "@minthe/ui/blocks/site-config-screen"

export function SiteConfigEditPersistDemo() {
  const [mode, setMode] = React.useState<"form" | "source">("form")
  const [lastChange, setLastChange] = React.useState("No changes yet.")
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[620px] overflow-hidden rounded-lg border border-border">
        <SiteConfigScreen
          onSourceModeChange={(sourceMode) =>
            setMode(sourceMode ? "source" : "form")
          }
          onChange={(value) =>
            setLastChange(`Saved "${value.name}" from the ${mode} editor`)
          }
        />
      </div>
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {`Editor mode: ${mode} · ${lastChange}`}
      </p>
    </div>
  )
}
