"use client"

import * as React from "react"
import {
  SettingsContent,
  SettingsHeader,
  SettingsMain,
  SiteSection,
} from "@minthe/ui/blocks/settings-screen"

export function SettingsComposePageDemo() {
  const [savedName, setSavedName] = React.useState("")
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[520px] overflow-hidden rounded-lg border border-border">
        <SettingsMain>
          <SettingsContent>
            <SettingsHeader
              breadcrumb={["Project", "Site"]}
              title="Site"
              description="Manage project details, feedback widgets and language routing."
            />
            <SiteSection onSave={(name) => setSavedName(name)} />
          </SettingsContent>
        </SettingsMain>
      </div>
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {savedName
          ? `Saved project name: ${savedName}`
          : "Edit the project name and click Save."}
      </p>
    </div>
  )
}
