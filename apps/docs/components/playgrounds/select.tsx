"use client"

import { useState } from "react"
import {
  SelectField,
  SelectDescription,
  SelectError,
  SelectHeader,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  Select,
  SelectTrigger,
  SelectValue,
  type SelectSize,
} from "@minthe-ui/ui/select"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const REGIONS = [
  { label: "Frankfurt", value: "fra1" },
  { label: "Virginia", value: "iad1" },
  { label: "Tokyo", value: "hnd1" },
]

export function SelectPlayground() {
  const [size, setSize] = useState<SelectSize>("base")
  const [invalid, setInvalid] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = [
    'import { Select, SelectDescription, SelectField, SelectHeader, SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectLabel, SelectList, SelectPopup, SelectPortal, SelectPositioner, SelectTrigger, SelectValue } from "@minthe-ui/ui/select"',
    "",
    "const REGIONS = [",
    '  { label: "Frankfurt", value: "fra1" },',
    '  { label: "Virginia", value: "iad1" },',
    '  { label: "Tokyo", value: "hnd1" },',
    "]",
    "",
    '<SelectField name="region">',
    "  <SelectHeader>",
    "    <SelectLabel>Region</SelectLabel>",
    "  </SelectHeader>",
    "  <Select items={REGIONS}>",
    `    <SelectTrigger size="${size}">`,
    '      <SelectValue placeholder="Select a region" />',
    "      <SelectIcon />",
    "    </SelectTrigger>",
    "    <SelectPortal>",
    "      <SelectPositioner alignItemWithTrigger>",
    "        <SelectPopup>",
    "          <SelectList>",
    "            {REGIONS.map((region) => (",
    "              <SelectItem key={region.value} value={region.value}>",
    "                <SelectItemIndicator />",
    "                <SelectItemText>{region.label}</SelectItemText>",
    "              </SelectItem>",
    "            ))}",
    "          </SelectList>",
    "        </SelectPopup>",
    "      </SelectPositioner>",
    "    </SelectPortal>",
    "  </Select>",
    '  <SelectDescription>You can move a project later.</SelectDescription>',
    "</SelectField>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Select playground preview"
      code={code}
      preview={
        <div className="w-full max-w-60">
          <SelectField name="region" disabled={disabled} invalid={invalid}>
            <SelectHeader>
              <SelectLabel>Region</SelectLabel>
            </SelectHeader>
            <Select items={REGIONS}>
              <SelectTrigger size={size}>
                <SelectValue placeholder="Select a region" />
                <SelectIcon />
              </SelectTrigger>
              <SelectPortal>
                <SelectPositioner alignItemWithTrigger>
                  <SelectPopup>
                    <SelectList>
                      {REGIONS.map((region) => (
                        <SelectItem key={region.value} value={region.value}>
                          <SelectItemIndicator />
                          <SelectItemText>{region.label}</SelectItemText>
                        </SelectItem>
                      ))}
                    </SelectList>
                  </SelectPopup>
                </SelectPositioner>
              </SelectPortal>
            </Select>
            <SelectDescription>
              You can move a project later.
            </SelectDescription>
            {invalid ? (
              <SelectError match>Choose a region to continue.</SelectError>
            ) : null}
          </SelectField>
        </div>
      }
      controls={[
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "base", value: "base" },
            { label: "small", value: "small" },
          ],
          onChange: (value) => setSize(value as SelectSize),
        },
        {
          type: "switch",
          label: "invalid",
          checked: invalid,
          onChange: setInvalid,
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
