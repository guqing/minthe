"use client"

import { useState } from "react"
import { Checkbox } from "@minthe/ui/checkbox"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function CheckboxPlayground() {
  const [checked, setChecked] = useState(true)
  const [disabled, setDisabled] = useState(false)
  const [label, setLabel] = useState(true)

  const code = [
    "<label className=\"flex items-center gap-2 text-body\">",
    `  <Checkbox${checked ? " defaultChecked" : ""}${disabled ? " disabled" : ""} />`,
    label ? "  Accept terms" : null,
    "</label>",
  ]
    .filter((line): line is string => line !== null)
    .join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <label className="flex items-center gap-2 text-body text-foreground">
          <Checkbox
            checked={checked}
            onCheckedChange={(value) => setChecked(Boolean(value))}
            disabled={disabled}
            aria-label={label ? undefined : "Accept terms"}
          />
          {label ? "Accept terms" : null}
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
          type: "switch",
          label: "disabled",
          checked: disabled,
          onChange: setDisabled,
        },
        {
          type: "switch",
          label: "label",
          checked: label,
          onChange: setLabel,
        },
      ]}
    />
  )
}
