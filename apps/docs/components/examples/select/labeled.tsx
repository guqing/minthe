"use client";

import { Select } from "@minthe-ui/ui/select";
import { Tooltip } from "@minthe-ui/ui/tooltip";

const REGIONS = [
  { label: "Frankfurt", value: "fra1" },
  { label: "Virginia", value: "iad1" },
  { label: "San Francisco", value: "sfo1" },
  { label: "Singapore", value: "sin1" },
  { label: "Tokyo", value: "hnd1" },
];

const LabeledExample = () => (
  <Select.Field className="w-full max-w-60" name="region">
    <Select.Header>
      <Select.Label>
        Region
        <Select.Optional>(Optional)</Select.Optional>
      </Select.Label>
      <Tooltip.Info>Where your functions run by default</Tooltip.Info>
    </Select.Header>
    <Select.Root items={REGIONS}>
      <Select.Trigger size="base">
        <Select.Value placeholder="Select a region" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger>
          <Select.Popup>
            <Select.List>
              {REGIONS.map((region) => (
                <Select.Item key={region.value} value={region.value}>
                  <Select.ItemIndicator />
                  <Select.ItemText>{region.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
    <Select.Description>You can move a project later.</Select.Description>
  </Select.Field>
);

export default LabeledExample;