"use client"

import * as React from "react"
import {
  SettingsLayout,
  type SettingsNavItem,
  type SettingsNavSection,
} from "@minthe/ui/blocks/settings-layout"

const sections: SettingsNavSection[] = [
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
]

const copy: Record<string, string> = {
  overview: "Workspace identity, defaults, and team-wide preferences.",
  plan: "Compare plans and change your subscription.",
  invoices: "Download past invoices and update billing details.",
}

export function SettingsLayoutCustomSectionsDemo() {
  const [selected, setSelected] = React.useState<SettingsNavItem>({
    id: "overview",
    label: "Overview",
  })

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <SettingsLayout
        className="h-[440px] w-full"
        rail={null}
        title="Workspace"
        sections={sections}
        onSelect={setSelected}
      >
        <div className="flex flex-col gap-1">
          <p className="text-meta text-muted-foreground">Workspace settings</p>
          <h1 className="text-heading">{selected.label}</h1>
          <p className="text-body text-muted-foreground">
            {copy[selected.id] ?? "Custom section content."}
          </p>
        </div>
        <p className="text-meta-sm text-muted-foreground">
          Selected section id: {selected.id}
        </p>
      </SettingsLayout>
    </div>
  )
}
