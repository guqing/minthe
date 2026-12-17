"use client"

import {
  Checkbox,
  CheckboxContent,
  CheckboxDescription,
  CheckboxField,
  CheckboxHeader,
  CheckboxIndicator,
  CheckboxLabel,
} from "@minthe/ui/checkbox"

const ENVIRONMENTS = [
  {
    checked: true,
    description: "Updates will affect your live site.",
    label: "Production",
    value: "production",
  },
  {
    checked: false,
    description: "A private copy for review.",
    label: "Staging",
    value: "staging",
  },
]

export function CheckboxCardsDemo() {
  return (
    <div className="flex w-full max-w-80 flex-col gap-2">
      {ENVIRONMENTS.map((environment) => (
        <CheckboxField
          key={environment.value}
          name={environment.value}
          variant="card"
        >
          <Checkbox defaultChecked={environment.checked}>
            <CheckboxIndicator />
          </Checkbox>
          <CheckboxContent>
            <CheckboxHeader>
              <CheckboxLabel>{environment.label}</CheckboxLabel>
            </CheckboxHeader>
            <CheckboxDescription>
              {environment.description}
            </CheckboxDescription>
          </CheckboxContent>
        </CheckboxField>
      ))}
    </div>
  )
}
