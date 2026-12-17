"use client"

import {
  Radio,
  RadioContent,
  RadioDescription,
  RadioField,
  RadioGroup,
  RadioHeader,
  RadioHint,
  RadioIndicator,
  RadioLabel,
  RadioLegend,
  RadioOption,
} from "@minthe/ui/radio"

const PLANS = [
  {
    description: "For personal projects.",
    hint: "(Current)",
    label: "Hobby",
    value: "hobby",
  },
  {
    description: "Custom domains and analytics.",
    label: "Pro",
    value: "pro",
  },
  {
    description: "SSO and audit logs.",
    label: "Enterprise",
    value: "enterprise",
  },
]

export function RadioLabeledDemo() {
  return (
    <RadioField className="w-fit max-w-80" name="plan">
      <RadioGroup defaultValue="hobby">
        <RadioLegend>Plan</RadioLegend>
        {PLANS.map((plan) => (
          <RadioOption key={plan.value}>
            <Radio value={plan.value}>
              <RadioIndicator />
            </Radio>
            <RadioContent>
              <RadioHeader>
                <RadioLabel>{plan.label}</RadioLabel>
                {plan.hint === undefined ? null : (
                  <RadioHint>{plan.hint}</RadioHint>
                )}
              </RadioHeader>
              <RadioDescription>{plan.description}</RadioDescription>
            </RadioContent>
          </RadioOption>
        ))}
      </RadioGroup>
    </RadioField>
  )
}
