"use client"

import {
  Select,
  SelectDescription,
  SelectField,
  SelectHeader,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectOptional,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue,
} from "@minthe/ui/select"
import { TooltipInfo } from "@minthe/ui/tooltip"

const REGIONS = [
  { label: "Frankfurt", value: "fra1" },
  { label: "Virginia", value: "iad1" },
  { label: "San Francisco", value: "sfo1" },
  { label: "Singapore", value: "sin1" },
  { label: "Tokyo", value: "hnd1" },
]

export function SelectLabeledDemo() {
  return (
    <SelectField className="w-full max-w-60" name="region">
      <SelectHeader>
        <SelectLabel>
          Region
          <SelectOptional>(Optional)</SelectOptional>
        </SelectLabel>
        <TooltipInfo>Where your functions run by default</TooltipInfo>
      </SelectHeader>
      <Select items={REGIONS}>
        <SelectTrigger size="base">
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
      <SelectDescription>You can move a project later.</SelectDescription>
    </SelectField>
  )
}
