"use client"

import {
  Combobox,
  ComboboxClear,
  ComboboxDescription,
  ComboboxEmpty,
  ComboboxError,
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

type Member = { label: string; value: string }

const MEMBERS: Member[] = [
  { label: "Ada Rowan", value: "ada" },
  { label: "Bram Holt", value: "bram" },
  { label: "Cleo Varga", value: "cleo" },
  { label: "Dev Anand", value: "dev" },
]

export function ComboboxInvalidDemo() {
  return (
    <ComboboxField className="w-60" invalid name="reviewer">
      <ComboboxHeader>
        <ComboboxLabel>Reviewer</ComboboxLabel>
      </ComboboxHeader>
      <Combobox items={MEMBERS}>
        <ComboboxInputGroup size="small">
          <ComboboxInput placeholder="Search members" />
          <ComboboxClear />
          <ComboboxTrigger />
        </ComboboxInputGroup>
        <ComboboxPortal>
          <ComboboxPositioner>
            <ComboboxPopup>
              <ComboboxEmpty>No one found.</ComboboxEmpty>
              <ComboboxList>
                {(member: Member) => (
                  <ComboboxItem key={member.value} value={member}>
                    <ComboboxItemIndicator />
                    <ComboboxItemText>{member.label}</ComboboxItemText>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </Combobox>
      <ComboboxDescription>We email them a request.</ComboboxDescription>
      <ComboboxError match>Pick a reviewer.</ComboboxError>
    </ComboboxField>
  )
}
