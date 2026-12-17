"use client"

import {
  Select,
  SelectDescription,
  SelectError,
  SelectField,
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
  SelectTrigger,
  SelectValue,
} from "@minthe/ui/select"

const PLANS = [
  { label: "Hobby", value: "hobby" },
  { label: "Pro", value: "pro" },
  { label: "Enterprise", value: "enterprise" },
]

export function SelectInvalidDemo() {
  return (
    <SelectField className="w-full max-w-60" invalid name="plan">
      <SelectHeader>
        <SelectLabel>Plan</SelectLabel>
      </SelectHeader>
      <Select items={PLANS}>
        <SelectTrigger size="base">
          <SelectValue placeholder="Select a plan" />
          <SelectIcon />
        </SelectTrigger>
        <SelectPortal>
          <SelectPositioner alignItemWithTrigger>
            <SelectPopup>
              <SelectList>
                {PLANS.map((plan) => (
                  <SelectItem key={plan.value} value={plan.value}>
                    <SelectItemIndicator />
                    <SelectItemText>{plan.label}</SelectItemText>
                  </SelectItem>
                ))}
              </SelectList>
            </SelectPopup>
          </SelectPositioner>
        </SelectPortal>
      </Select>
      <SelectDescription>Billed monthly.</SelectDescription>
      <SelectError match>Choose a plan to continue.</SelectError>
    </SelectField>
  )
}
