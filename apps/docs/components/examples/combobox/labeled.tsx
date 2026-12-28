"use client";

import { Combobox } from "@minthe-ui/ui/combobox";

type Region = { label: string; value: string };

const REGIONS: Region[] = [
  { label: "Frankfurt", value: "fra1" },
  { label: "Stockholm", value: "arn1" },
  { label: "London", value: "lhr1" },
  { label: "Virginia", value: "iad1" },
  { label: "San Francisco", value: "sfo1" },
  { label: "Singapore", value: "sin1" },
  { label: "Tokyo", value: "hnd1" },
];

const LabeledExample = () => (
  <Combobox.Field className="w-60" name="region">
    <Combobox.Header>
      <Combobox.Label>Region</Combobox.Label>
    </Combobox.Header>
    <Combobox.Root items={REGIONS}>
      <Combobox.InputGroup size="base">
        <Combobox.Input placeholder="Search regions" />
        <Combobox.Clear />
        <Combobox.Trigger />
      </Combobox.InputGroup>
      <Combobox.Portal>
        <Combobox.Positioner>
          <Combobox.Popup>
            <Combobox.Empty>No region found.</Combobox.Empty>
            <Combobox.List>
              {(region: Region) => (
                <Combobox.Item key={region.value} value={region}>
                  <Combobox.ItemIndicator />
                  <Combobox.ItemText>{region.label}</Combobox.ItemText>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  </Combobox.Field>
);

export default LabeledExample;
