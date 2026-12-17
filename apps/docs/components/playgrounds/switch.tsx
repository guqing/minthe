"use client"

import { useState } from "react"
import { Switch } from "@minthe/ui/switch"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function SwitchPlayground() {
  const [checked, setChecked] = useState(true)
  const [size, setSize] = useState<"default" | "sm">("default")
  const [disabled, setDisabled] = useState(false)

  const code = [
    "<Switch",
    checked ? "  defaultChecked" : null,
    size === "sm" ? '  size="sm"' : null,
    disabled ? "  disabled" : null,
    "/>",
  ]
    .filter((line): line is string => line !== null)
    .join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <label className="flex items-center gap-3 text-body text-foreground">
          <Switch
            checked={checked}
            onCheckedChange={(value) => setChecked(Boolean(value))}
            size={size}
            disabled={disabled}
            aria-label="Assistant"
          />
          <span>Assistant</span>
        </label>
      }
      controls={[
        {
          type: "switch",
          label: "checked",
          checked,
          onChange: setChecked,
        },
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "default", value: "default" },
            { label: "sm", value: "sm" },
          ],
          onChange: (value) => setSize(value as "default" | "sm"),
        },
        {
          type: "switch",
          label: "disabled",
          checked: disabled,
          onChange: setDisabled,
        },
      ]}
    />
  )
}
