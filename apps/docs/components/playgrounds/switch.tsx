"use client"

import { useState } from "react"
import {
  Switch,
  SwitchContent,
  SwitchDescription,
  SwitchField,
  SwitchHeader,
  SwitchLabel,
  SwitchThumb,
  type SwitchFieldSide,
  type SwitchSize,
} from "@minthe/ui/switch"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function SwitchPlayground() {
  const [side, setSide] = useState<SwitchFieldSide>("start")
  const [size, setSize] = useState<SwitchSize>("small")
  const [disabled, setDisabled] = useState(false)

  const code = [
    'import { Switch, SwitchField } from "@minthe/ui/switch"',
    "",
    `<SwitchField${disabled ? " disabled" : ""} side="${side}" size="${size}">`,
    '  <Switch defaultChecked size="small">',
    "    <SwitchThumb />",
    "  </Switch>",
    "  <SwitchContent>",
    "    <SwitchHeader>",
    "      <SwitchLabel>Page feedback</SwitchLabel>",
    "    </SwitchHeader>",
    "    <SwitchDescription>",
    "      Readers can rate each page and leave a comment.",
    "    </SwitchDescription>",
    "  </SwitchContent>",
    "</SwitchField>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <div className="w-fit max-w-80">
          <SwitchField disabled={disabled} side={side} size={size}>
            <Switch defaultChecked size="small">
              <SwitchThumb />
            </Switch>
            <SwitchContent>
              <SwitchHeader>
                <SwitchLabel>Page feedback</SwitchLabel>
              </SwitchHeader>
              <SwitchDescription>
                Readers can rate each page and leave a comment.
              </SwitchDescription>
            </SwitchContent>
          </SwitchField>
        </div>
      }
      controls={[
        {
          type: "segmented",
          label: "side",
          value: side,
          options: [
            { label: "start", value: "start" },
            { label: "end", value: "end" },
          ],
          onChange: (value) => setSide(value as SwitchFieldSide),
        },
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "small", value: "small" },
            { label: "base", value: "base" },
          ],
          onChange: (value) => setSize(value as SwitchSize),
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
