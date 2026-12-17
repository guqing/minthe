"use client"

import * as React from "react"
import {
  SettingsContent,
  SettingsDangerZone,
  SettingsHeader,
  SettingsMain,
} from "@minthe/ui/blocks/settings-screen"

export function SettingsDangerZonePlacementDemo() {
  const [status, setStatus] = React.useState("")
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[420px] overflow-hidden rounded-lg border border-border">
        <SettingsMain>
          <SettingsContent>
            <SettingsHeader
              breadcrumb={["Project", "Site"]}
              title="Site"
              description="Manage project details."
            />
            <SettingsDangerZone
              description="Purge unsaved changes and force-sync with your Git repository."
              actionLabel="Reset editor"
              onAction={() => setStatus("Editor reset requested.")}
            />
          </SettingsContent>
        </SettingsMain>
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
