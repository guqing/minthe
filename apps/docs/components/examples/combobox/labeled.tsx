"use client"

import {
  Combobox,
  ComboboxClear,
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
} from "@minthe/ui/combobox"

type Region = { label: string; value: string }

const REGIONS: Region[] = [
  { label: "Frankfurt", value: "fra1" },
  { label: "Stockholm", value: "arn1" },
  { label: "London", value: "lhr1" },
  { label: "Virginia", value: "iad1" },
  { label: "San Francisco", value: "sfo1" },
  { label: "Singapore", value: "sin1" },
  { label: "Tokyo", value: "hnd1" },
]

export function ComboboxLabeledDemo() {
  return (
    <ComboboxField className="w-60" name="region">
      <ComboboxHeader>
        <ComboboxLabel>Region</ComboboxLabel>
      </ComboboxHeader>
      <Combobox items={REGIONS}>
        <ComboboxInputGroup size="base">
          <ComboboxInput placeholder="Search regions" />
          <ComboboxClear />
          <ComboboxTrigger />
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
    </ComboboxField>
  )
}
