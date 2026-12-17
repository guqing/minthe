"use client"

import * as React from "react"
import { AssistantConfigScreen } from "@minthe/ui/blocks/assistant-config-screen"

export function AssistantPersistSettingsDemo() {
  const [saved, setSaved] = React.useState("No changes saved yet.")
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[620px] overflow-hidden rounded-lg border border-border">
        <AssistantConfigScreen
          onSave={(value) =>
            setSaved(
              `Saved ${value.supportEmail} · ${value.domains.length} domain(s) · ${value.starterQuestions.length} starter question(s) · ${value.botProtection}`
            )
          }
        />
      </div>
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {saved}
      </p>
    </div>
  )
}
