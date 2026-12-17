"use client"

import * as React from "react"
import { SettingsDangerZone } from "@minthe/ui/blocks/settings-screen"

export function SettingsDangerZoneDemo() {
  const [reset, setReset] = React.useState(false)
  return (
    <div className="flex max-w-xl flex-col gap-2">
      <SettingsDangerZone
        description="Purge unsaved changes and force-sync with your Git repository."
        actionLabel="Reset editor"
        onAction={() => setReset(true)}
      />
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {reset ? "Editor reset requested." : ""}
      </p>
    </div>
  )
}
