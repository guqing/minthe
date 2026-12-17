"use client"

import * as React from "react"
import { AssistantConfigScreen } from "@minthe/ui/blocks/assistant-config-screen"

export function AssistantConfigScreenDemo() {
  const [status, setStatus] = React.useState(
    "Change a setting to see callbacks."
  )
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[620px] overflow-hidden rounded-lg border border-border">
        <AssistantConfigScreen
          onSave={(value) =>
            setStatus(`Saved ${value.supportEmail} / ${value.salesEmail}`)
          }
          onAddDomain={(domain) => setStatus(`Added domain: ${domain}`)}
          onAddStarterQuestion={(question) =>
            setStatus(`Added starter question: ${question}`)
          }
          onExplorePlans={() => setStatus("Explore plans opened")}
        />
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
