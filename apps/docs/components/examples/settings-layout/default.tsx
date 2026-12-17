"use client"

import * as React from "react"
import {
  SettingsLayout,
  type SettingsNavItem,
} from "@minthe/ui/blocks/settings-layout"
import { Input } from "@minthe/ui/input"

const descriptions: Record<string, string> = {
  domain: "Connect a custom domain and manage redirects.",
  site: "Control how your documentation appears to readers.",
  access: "Decide who can view and edit this project.",
  editor: "Tune the writing experience for your team.",
  git: "Sync content with your Git repository.",
  publishing: "Choose when changes go live.",
  general: "Manage organization-wide defaults.",
  members: "Invite teammates and assign roles.",
  billing: "Review your plan and payment details.",
  usage: "Track page views and assistant usage.",
  support: "Find answers or contact the team.",
  skills: "Configure reusable assistant skills.",
  "api-keys": "Create and revoke project API keys.",
  exports: "Download your content as Markdown.",
  profile: "Update your name and avatar.",
  notifications: "Choose which emails you receive.",
}

export function SettingsLayoutDefaultDemo() {
  const [selected, setSelected] = React.useState<SettingsNavItem>({
    id: "domain",
    label: "Domain setup",
  })

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <SettingsLayout className="h-[600px] w-full" onSelect={setSelected}>
        <div className="flex flex-col gap-1">
          <p className="text-meta text-muted-foreground">Project settings</p>
          <h1 className="text-heading">{selected.label}</h1>
          <p className="text-body text-muted-foreground">
            {descriptions[selected.id] ??
              "Manage this part of your workspace."}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="settings-value-demo"
            className="text-label text-foreground"
          >
            Setting value
          </label>
          <Input
            id="settings-value-demo"
            placeholder={`Value for ${selected.id}`}
          />
        </div>
      </SettingsLayout>
    </div>
  )
}
