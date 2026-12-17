"use client"

import * as React from "react"
import { AssistantTrialBanner } from "@minthe/ui/blocks/assistant-config-screen"
import { Button } from "@minthe/ui/button"

export function AssistantTrialBannerDemo() {
  const [visible, setVisible] = React.useState(true)
  const [status, setStatus] = React.useState("")
  return (
    <div className="flex max-w-xl flex-col gap-3">
      {visible ? (
        <AssistantTrialBanner
          onExplorePlans={() => setStatus("Explore plans opened")}
          onDismiss={() => {
            setVisible(false)
            setStatus("Trial banner dismissed")
          }}
        />
      ) : (
        <div>
          <Button
            variant="secondary"
            size="base"
            onClick={() => setVisible(true)}
          >
            Show banner
          </Button>
        </div>
      )}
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
