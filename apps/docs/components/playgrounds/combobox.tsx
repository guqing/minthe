"use client"

import { useState } from "react"
import {
  Combobox,
  ComboboxClear,
  ComboboxDescription,
  ComboboxEmpty,
  ComboboxField,
  ComboboxHeader,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxTrigger,
  type ComboboxSize,
} from "@minthe-ui/ui/combobox"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

type Region = { label: string; value: string }

const REGIONS: Region[] = [
  { label: "Frankfurt", value: "fra1" },
  { label: "Virginia", value: "iad1" },
  { label: "Tokyo", value: "hnd1" },
]

export function ComboboxPlayground() {
  const [size, setSize] = useState<ComboboxSize>("base")
  const [invalid, setInvalid] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = [
    'import { Combobox, ComboboxClear, ComboboxDescription, ComboboxEmpty, ComboboxField, ComboboxHeader, ComboboxInput, ComboboxInputGroup, ComboboxItem, ComboboxItemIndicator, ComboboxItemText, ComboboxLabel, ComboboxList, ComboboxPopup, ComboboxPortal, ComboboxPositioner, ComboboxTrigger } from "@minthe-ui/ui/combobox"',
    "",
    "type Region = { label: string; value: string }",
    "",
    "const REGIONS: Region[] = [",
    '  { label: "Frankfurt", value: "fra1" },',
    '  { label: "Virginia", value: "iad1" },',
    '  { label: "Tokyo", value: "hnd1" },',
    "]",
    "",
    '<ComboboxField name="region">',
    "  <ComboboxHeader>",
    "    <ComboboxLabel>Region</ComboboxLabel>",
    "  </ComboboxHeader>",
    "  <Combobox items={REGIONS}>",
    `    <ComboboxInputGroup size="${size}">`,
    '      <ComboboxInput placeholder="Search regions" />',
    "      <ComboboxClear />",
    '      <ComboboxTrigger aria-label="Open regions" />',
    "    </ComboboxInputGroup>",
    "    <ComboboxPortal>",
    "      <ComboboxPositioner>",
    "        <ComboboxPopup>",
    '          <ComboboxEmpty>No region found.</ComboboxEmpty>',
    "          <ComboboxList>",
    "            {(region: Region) => (",
    "              <ComboboxItem key={region.value} value={region}>",
    "                <ComboboxItemIndicator />",
    "                <ComboboxItemText>{region.label}</ComboboxItemText>",
    "              </ComboboxItem>",
    "            )}",
    "          </ComboboxList>",
    "        </ComboboxPopup>",
    "      </ComboboxPositioner>",
    "    </ComboboxPortal>",
    "  </Combobox>",
    '  <ComboboxDescription>You can move a project later.</ComboboxDescription>',
    "</ComboboxField>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Combobox playground preview"
      code={code}
      preview={
        <div className="w-60">
          <ComboboxField
            disabled={disabled}
            invalid={invalid}
            name="region"
          >
            <ComboboxHeader>
              <ComboboxLabel>Region</ComboboxLabel>
            </ComboboxHeader>
            <Combobox items={REGIONS}>
              <ComboboxInputGroup size={size}>
                <ComboboxInput placeholder="Search regions" />
                <ComboboxClear />
                <ComboboxTrigger aria-label="Open regions" />
              </ComboboxInputGroup>
              <ComboboxPortal>
                <ComboboxPositioner>
                  <ComboboxPopup>
                    <ComboboxEmpty>No region found.</ComboboxEmpty>
                    <ComboboxList>
                      {(region: Region) => (
                        <ComboboxItem key={region.value} value={region}>
                          <ComboboxItemIndicator />
                          <ComboboxItemText>{region.label}</ComboboxItemText>
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxPopup>
                </ComboboxPositioner>
              </ComboboxPortal>
            </Combobox>
            <ComboboxDescription>
              You can move a project later.
            </ComboboxDescription>
          </ComboboxField>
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
          onChange: (value) => setSize(value as ComboboxSize),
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
