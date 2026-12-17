"use client"

import { useState } from "react"
import { Switch } from "@minthe/ui/switch"

export function SwitchBasicDemo() {
  const [enabled, setEnabled] = useState(true)

  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-4">
      <div className="flex flex-col gap-0.5">
        <span className="text-body">Assistant</span>
        <span className="text-meta-sm text-muted-foreground">
          {enabled ? "Enabled" : "Disabled"}
        </span>
      </div>
      <Switch
        checked={enabled}
        onCheckedChange={setEnabled}
        aria-label="Assistant"
      />
    </div>
  )
}
