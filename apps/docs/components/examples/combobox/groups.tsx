"use client";

import { Combobox } from "@minthe-ui/ui/combobox";
import { Fragment } from "react";

type Region = { label: string; value: string };
type RegionGroup = { items: Region[]; value: string };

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
];

const UNAVAILABLE = new Set(["cle1"]);

const GroupsExample = () => (
  <Combobox.Field className="w-60" name="region">
    <Combobox.Header>
      <Combobox.Label>Region</Combobox.Label>
    </Combobox.Header>
    <Combobox.Root items={GROUPS}>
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
              {(group: RegionGroup, index: number) => (
                <Fragment key={group.value}>
                  {index > 0 ? <Combobox.Separator /> : null}
                  <Combobox.Group items={group.items}>
                    <Combobox.GroupLabel>{group.value}</Combobox.GroupLabel>
                    <Combobox.Collection>
                      {(region: Region) => (
                        <Combobox.Item
                          disabled={UNAVAILABLE.has(region.value)}
                          key={region.value}
                          value={region}
                        >
                          <Combobox.ItemIndicator />
                          <Combobox.ItemText>{region.label}</Combobox.ItemText>
                        </Combobox.Item>
                      )}
                    </Combobox.Collection>
                  </Combobox.Group>
                </Fragment>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  </Combobox.Field>
);

export default GroupsExample;
