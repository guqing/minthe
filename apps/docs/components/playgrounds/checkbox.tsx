"use client"

import { useState } from "react"
import {
  Checkbox,
  CheckboxContent,
  CheckboxDescription,
  CheckboxField,
  CheckboxHeader,
  CheckboxIndicator,
  CheckboxLabel,
  type CheckboxFieldSide,
  type CheckboxFieldSize,
  type CheckboxFieldVariant,
} from "@minthe/ui/checkbox"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function CheckboxPlayground() {
  const [variant, setVariant] =
    useState<CheckboxFieldVariant>("default")
  const [side, setSide] = useState<CheckboxFieldSide>("start")
  const [size, setSize] = useState<CheckboxFieldSize>("small")
  const [indeterminate, setIndeterminate] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = [
    'import { Checkbox, CheckboxField } from "@minthe/ui/checkbox"',
    "",
    `<CheckboxField${disabled ? " disabled" : ""} variant="${variant}" side="${side}" size="${size}">`,
    `  <Checkbox${indeterminate ? " indeterminate" : ""} defaultChecked>`,
    "    <CheckboxIndicator />",
    "  </Checkbox>",
    "  <CheckboxContent>",
    "    <CheckboxHeader>",
    "      <CheckboxLabel>Production</CheckboxLabel>",
    "    </CheckboxHeader>",
    "    <CheckboxDescription>",
    "      Updates will affect your live site.",
    "    </CheckboxDescription>",
    "  </CheckboxContent>",
    "</CheckboxField>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <div className="w-fit max-w-80">
          <CheckboxField disabled={disabled} variant={variant} side={side} size={size}>
            <Checkbox defaultChecked indeterminate={indeterminate}>
              <CheckboxIndicator />
            </Checkbox>
            <CheckboxContent>
              <CheckboxHeader>
                <CheckboxLabel>Production</CheckboxLabel>
              </CheckboxHeader>
              <CheckboxDescription>
                Updates will affect your live site.
              </CheckboxDescription>
            </CheckboxContent>
          </CheckboxField>
        </div>
      }
      controls={[
        {
          type: "segmented",
          label: "variant",
          value: variant,
          options: [
            { label: "default", value: "default" },
            { label: "card", value: "card" },
          ],
          onChange: (value) => setVariant(value as CheckboxFieldVariant),
        },
        {
          type: "segmented",
          label: "side",
          value: side,
          options: [
            { label: "start", value: "start" },
            { label: "end", value: "end" },
          ],
          onChange: (value) => setSide(value as CheckboxFieldSide),
        },
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "small", value: "small" },
            { label: "base", value: "base" },
          ],
          onChange: (value) => setSize(value as CheckboxFieldSize),
        },
        {
          type: "switch",
          label: "indeterminate",
          checked: indeterminate,
          onChange: setIndeterminate,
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
