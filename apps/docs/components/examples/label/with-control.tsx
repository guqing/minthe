"use client"

import { useState } from "react"
import { Label } from "@minthe/ui/label"
import { Switch } from "@minthe/ui/switch"

export function LabelWithControlDemo() {
  const [enabled, setEnabled] = useState(true)

  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-4">
      <div className="flex flex-col gap-0.5">
        <Label htmlFor="label-notifications">Email notifications</Label>
        <span className="text-meta-sm text-muted-foreground">
          {enabled ? "On — sent after each publish" : "Off"}
        </span>
      </div>
      <Switch
        id="label-notifications"
        checked={enabled}
        onCheckedChange={setEnabled}
      />
    </div>
  )
}
