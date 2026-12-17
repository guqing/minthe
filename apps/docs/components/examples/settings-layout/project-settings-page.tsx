"use client"

import * as React from "react"
import {
  SettingsLayout,
  type SettingsNavItem,
} from "@minthe/ui/blocks/settings-layout"
import { Button } from "@minthe/ui/button"
import { Input } from "@minthe/ui/input"

const copy: Record<string, { title: string; description: string }> = {
  domain: {
    title: "Domain setup",
    description: "Connect a custom domain and verify your DNS records.",
  },
  site: {
    title: "Site settings",
    description: "Manage how readers see your documentation.",
  },
  access: {
    title: "Access",
    description: "Control who can view, comment on, or edit pages.",
  },
}

export function SettingsLayoutProjectSettingsPageDemo() {
  const [selected, setSelected] = React.useState<SettingsNavItem>({
    id: "domain",
    label: "Domain setup",
  })
  const [status, setStatus] = React.useState("No changes saved")
  const content = copy[selected.id] ?? {
    title: selected.label,
    description: "Update this section of your project settings.",
  }

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <SettingsLayout
        className="h-[560px] w-full"
        onSelect={(item) => {
          setSelected(item)
          setStatus("No changes saved")
        }}
        sidebarFooter={
          <p className="px-1 text-meta-sm text-muted-foreground">
            Starter plan · 5 pages
          </p>
        }
      >
        <header className="flex flex-col gap-1">
          <h1 className="text-heading">{content.title}</h1>
          <p className="text-body text-muted-foreground">
            {content.description}
          </p>
        </header>
        <div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4">
          <label
            htmlFor="project-settings-input"
            className="text-label text-foreground"
          >
            {content.title}
          </label>
          <Input
            id="project-settings-input"
            placeholder={`Enter ${content.title.toLowerCase()}`}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="base"
            onClick={() => setStatus(`Saved ${content.title}`)}
          >
            Save changes
          </Button>
          <span className="text-meta-sm text-muted-foreground">
            {status}
          </span>
        </div>
      </SettingsLayout>
    </div>
  )
}
