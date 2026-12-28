"use client";

import { Radio } from "@minthe-ui/ui/radio";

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
];

const LabeledExample = () => (
  <Radio.Field className="w-fit max-w-80" name="plan">
    <Radio.Group defaultValue="hobby">
      <Radio.Legend>Plan</Radio.Legend>
      {PLANS.map((plan) => (
        <Radio.Option key={plan.value}>
          <Radio.Root value={plan.value}>
            <Radio.Indicator />
          </Radio.Root>
          <Radio.Content>
            <Radio.Header>
              <Radio.Label>{plan.label}</Radio.Label>
              {plan.hint === undefined ? null : (
                <Radio.Hint>{plan.hint}</Radio.Hint>
              )}
            </Radio.Header>
            <Radio.Description>{plan.description}</Radio.Description>
          </Radio.Content>
        </Radio.Option>
      ))}
    </Radio.Group>
  </Radio.Field>
);

export default LabeledExample;