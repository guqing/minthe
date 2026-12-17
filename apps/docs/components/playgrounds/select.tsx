"use client"

import { useState } from "react"
import {
  SelectField,
  SelectDescription,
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
} from "@minthe/ui/select"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const REGIONS = [
  { label: "Frankfurt", value: "fra1" },
  { label: "Virginia", value: "iad1" },
  { label: "Tokyo", value: "hnd1" },
]

export function SelectPlayground() {
  const [size, setSize] = useState<SelectSize>("base")

  const code = [
    'import { Select, SelectDescription, SelectField, SelectHeader, SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectLabel, SelectList, SelectPopup, SelectPortal, SelectPositioner, SelectTrigger, SelectValue } from "@minthe/ui/select"',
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
          <SelectField name="region">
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
      ]}
    />
  )
}
