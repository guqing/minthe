"use client"

import { Fragment } from "react"
import {
  Combobox,
  ComboboxClear,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxField,
  ComboboxGroup,
  ComboboxGroupLabel,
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
  ComboboxSeparator,
  ComboboxTrigger,
} from "@minthe/ui/combobox"

type Region = { label: string; value: string }
type RegionGroup = { items: Region[]; value: string }

const GROUPS: RegionGroup[] = [
  {
    items: [
      { label: "Frankfurt", value: "fra1" },
      { label: "Stockholm", value: "arn1" },
      { label: "London", value: "lhr1" },
    ],
    value: "Europe",
  },
  {
    items: [
      { label: "Virginia", value: "iad1" },
      { label: "San Francisco", value: "sfo1" },
      { label: "Cleveland", value: "cle1" },
    ],
    value: "North America",
  },
]

const UNAVAILABLE = new Set(["cle1"])

export function ComboboxGroupsDemo() {
  return (
    <ComboboxField className="w-60" name="region">
      <ComboboxHeader>
        <ComboboxLabel>Region</ComboboxLabel>
      </ComboboxHeader>
      <Combobox items={GROUPS}>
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
                {(group: RegionGroup, index: number) => (
                  <Fragment key={group.value}>
                    {index > 0 ? <ComboboxSeparator /> : null}
                    <ComboboxGroup items={group.items}>
                      <ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
                      <ComboboxCollection>
                        {(region: Region) => (
                          <ComboboxItem
                            disabled={UNAVAILABLE.has(region.value)}
                            key={region.value}
                            value={region}
                          >
                            <ComboboxItemIndicator />
                            <ComboboxItemText>{region.label}</ComboboxItemText>
                          </ComboboxItem>
                        )}
                      </ComboboxCollection>
                    </ComboboxGroup>
                  </Fragment>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </Combobox>
    </ComboboxField>
  )
}
