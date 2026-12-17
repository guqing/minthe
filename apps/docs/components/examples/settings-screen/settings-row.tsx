"use client"

import * as React from "react"
import { Globe, Languages, ThumbsUp } from "lucide-react"
import {
  SettingsCard,
  SettingsRow,
  SettingsSection,
  SettingsSelectRow,
  SettingsSwitchRow,
} from "@minthe/ui/blocks/settings-screen"
import { Button } from "@minthe/ui/button"

export function SettingsRowDemo() {
  const [thumbs, setThumbs] = React.useState(true)
  const [language, setLanguage] = React.useState<string | null>("auto")
  const [status, setStatus] = React.useState(
    "Change a control to see callbacks."
  )
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <SettingsSection title="Site">
        <SettingsCard>
          <SettingsRow
            icon={<Globe aria-hidden="true" />}
            title="Project name"
            description="Shown in the topbar of your docs."
            action={
              <Button
                variant="primary"
                size="base"
                onClick={() => setStatus("Project name saved")}
              >
                Save
              </Button>
            }
          />
          <SettingsSwitchRow
            icon={<ThumbsUp aria-hidden="true" />}
            title="Thumbs rating"
            description="Enable thumbs up/down on your site"
            checked={thumbs}
            onCheckedChange={(checked) => {
              setThumbs(Boolean(checked))
              setStatus(`Thumbs rating: ${checked ? "on" : "off"}`)
            }}
          />
          <SettingsSelectRow
            icon={<Languages aria-hidden="true" />}
            title="Language routing"
            description="Send visitors to the page in their browser language."
            options={[
              { label: "Auto-route by language", value: "auto" },
              { label: "Off", value: "off" },
            ]}
            value={language}
            onValueChange={(value) => {
              setLanguage(value)
              setStatus(`Language routing: ${value ?? "none"}`)
            }}
          />
        </SettingsCard>
      </SettingsSection>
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
