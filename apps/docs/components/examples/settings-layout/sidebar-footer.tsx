"use client"

import * as React from "react"
import {
  SettingsLayout,
  type SettingsNavItem,
} from "@minthe/ui/blocks/settings-layout"
import { Button } from "@minthe/ui/button"

export function SettingsLayoutSidebarFooterDemo() {
  const [selected, setSelected] = React.useState<SettingsNavItem>({
    id: "domain",
    label: "Domain setup",
  })
  const [status, setStatus] = React.useState("Ready")

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <SettingsLayout
        className="h-[520px] w-full"
        onSelect={setSelected}
        sidebarFooter={
          <div className="flex flex-col gap-2 rounded-md border border-border bg-card p-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-label text-foreground">Starter plan</span>
              <span className="text-meta-sm text-muted-foreground">
                3 of 5 pages published
              </span>
            </div>
            <Button
              variant="secondary"
              size="small"
              onClick={() => setStatus("Upgrade clicked")}
            >
              Upgrade
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-1">
          <p className="text-meta text-muted-foreground">Settings</p>
          <h1 className="text-heading">{selected.label}</h1>
          <p className="text-body text-muted-foreground">
            The footer slot stays pinned below the scrolling navigation.
          </p>
        </div>
        <p className="text-meta-sm text-muted-foreground">
          Selected: {selected.id} · Status: {status}
        </p>
      </SettingsLayout>
    </div>
  )
}
