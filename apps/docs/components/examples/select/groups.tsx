"use client";

import { Badge } from "@minthe-ui/ui/badge";
import { Select } from "@minthe-ui/ui/select";
import { Fragment } from "react";

const GROUPS = [
  {
    items: [
      { count: 12, label: "Guides", value: "guides" },
      { count: 4, label: "Tutorials", value: "tutorials" },
    ],
    label: "Docs",
  },
  {
    items: [
      { count: 38, label: "Endpoints", value: "endpoints" },
      { count: 9, label: "Webhooks", value: "webhooks" },
    ],
    label: "API reference",
  },
];

const ITEMS = GROUPS.flatMap((group) => group.items);

const GroupsExample = () => (
  <Select.Field className="w-full max-w-60" name="section">
    <Select.Header>
      <Select.Label>Section</Select.Label>
    </Select.Header>
    <Select.Root defaultValue="guides" items={ITEMS}>
      <Select.Trigger size="small">
        <Select.Value />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.List>
              {GROUPS.map((group, index) => (
                <Fragment key={group.label}>
                  {index > 0 ? <Select.Separator /> : null}
                  <Select.Group>
                    <Select.GroupLabel>{group.label}</Select.GroupLabel>
                    {group.items.map((item) => (
                      <Select.Item key={item.value} value={item.value}>
                        <Select.ItemIndicator />
                        <Select.ItemText>{item.label}</Select.ItemText>
                        <Select.ItemEnd>
                          <Badge color="gray" size="inline">
                            {item.count}
                          </Badge>
                        </Select.ItemEnd>
                      </Select.Item>
                    ))}
                  </Select.Group>
                </Fragment>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  </Select.Field>
);

export default GroupsExample;