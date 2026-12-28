"use client";

import { Select } from "@minthe-ui/ui/select";

const PLANS = [
  { label: "Hobby", value: "hobby" },
  { label: "Pro", value: "pro" },
  { label: "Enterprise", value: "enterprise" },
];

const InvalidExample = () => (
  <Select.Field className="w-full max-w-60" invalid name="plan">
    <Select.Header>
      <Select.Label>Plan</Select.Label>
    </Select.Header>
    <Select.Root items={PLANS}>
      <Select.Trigger size="base">
        <Select.Value placeholder="Select a plan" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger>
          <Select.Popup>
            <Select.List>
              {PLANS.map((plan) => (
                <Select.Item key={plan.value} value={plan.value}>
                  <Select.ItemIndicator />
                  <Select.ItemText>{plan.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
    <Select.Description>Billed monthly.</Select.Description>
    <Select.Error match>Choose a plan to continue.</Select.Error>
  </Select.Field>
);

export default InvalidExample;