"use client"

import { useState } from "react"
import { Checkbox } from "@minthe/ui/checkbox"

const channels = [
  { value: "email", label: "Email" },
  { value: "slack", label: "Slack" },
  { value: "webhook", label: "Webhook" },
]

export function CheckboxGroupDemo() {
  const [selected, setSelected] = useState<string[]>(["email"])

  function toggle(value: string, checked: boolean) {
    setSelected((current) =>
      checked
        ? [...current, value]
        : current.filter((item) => item !== value)
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {channels.map((channel) => (
        <label key={channel.value} className="flex items-center gap-2 text-body">
          <Checkbox
            checked={selected.includes(channel.value)}
            onCheckedChange={(checked) => toggle(channel.value, checked)}
          />
          {channel.label}
        </label>
      ))}
      <span className="text-meta-sm text-muted-foreground">
        Selected: {selected.length > 0 ? selected.join(", ") : "none"}
      </span>
    </div>
  )
}
