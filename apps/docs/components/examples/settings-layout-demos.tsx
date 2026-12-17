"use client"

import * as React from "react"
import { SettingsLayout } from "@minthe/ui/blocks/settings-layout"
import { Input } from "@minthe/ui/input"

export function SettingsLayoutDemo() {
  const [selected, setSelected] = React.useState("Domain setup")

  return (
    <div className="w-full">
      <div className="h-[600px] w-full overflow-hidden rounded-lg border border-border">
        <SettingsLayout
          className="h-[600px]"
          onSelect={(item) => setSelected(item.label)}
        >
          <div className="flex flex-col gap-1">
            <p className="text-meta text-muted-foreground">Project settings</p>
            <h1 className="text-heading">{selected}</h1>
            <p className="text-body text-muted-foreground">
              Choose a section in the sidebar. The rail and sidebar stay fixed
              while the content column scrolls independently.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="settings-domain-demo"
              className="text-label text-foreground"
            >
              Custom domain
            </label>
            <Input
              id="settings-domain-demo"
              placeholder="yourdomain.com/docs"
            />
          </div>
        </SettingsLayout>
      </div>
    </div>
  )
}

export function SettingsLayoutMinimalDemo() {
  return (
    <div className="w-full">
      <div className="h-[440px] w-full overflow-hidden rounded-lg border border-border">
        <SettingsLayout
          className="h-[440px]"
          rail={null}
          title="Workspace"
          sections={[
            {
              id: "general",
              label: "General",
              items: [{ id: "overview", label: "Overview" }],
            },
            {
              id: "billing",
              label: "Billing",
              items: [
                { id: "plan", label: "Plan" },
                { id: "invoices", label: "Invoices" },
              ],
            },
          ]}
        >
          <h1 className="text-heading">Overview</h1>
          <p className="text-body text-muted-foreground">
            Custom sections keep the same 280px sidebar and content slot.
          </p>
        </SettingsLayout>
      </div>
    </div>
  )
}
