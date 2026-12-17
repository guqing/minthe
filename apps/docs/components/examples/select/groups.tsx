"use client"

import { Fragment } from "react"
import { Badge } from "@minthe/ui/badge"
import {
  Select,
  SelectField,
  SelectGroup,
  SelectGroupLabel,
  SelectHeader,
  SelectIcon,
  SelectItem,
  SelectItemEnd,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@minthe/ui/select"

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
]

const ITEMS = GROUPS.flatMap((group) => group.items)

export function SelectGroupsDemo() {
  return (
    <SelectField className="w-full max-w-60" name="section">
      <SelectHeader>
        <SelectLabel>Section</SelectLabel>
      </SelectHeader>
      <Select defaultValue="guides" items={ITEMS}>
        <SelectTrigger size="small">
          <SelectValue />
          <SelectIcon />
        </SelectTrigger>
        <SelectPortal>
          <SelectPositioner>
            <SelectPopup>
              <SelectList>
                {GROUPS.map((group, index) => (
                  <Fragment key={group.label}>
                    {index > 0 ? <SelectSeparator /> : null}
                    <SelectGroup>
                      <SelectGroupLabel>{group.label}</SelectGroupLabel>
                      {group.items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          <SelectItemIndicator />
                          <SelectItemText>{item.label}</SelectItemText>
                          <SelectItemEnd>
                            <Badge color="gray" size="inline">
                              {item.count}
                            </Badge>
                          </SelectItemEnd>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </Fragment>
                ))}
              </SelectList>
            </SelectPopup>
          </SelectPositioner>
        </SelectPortal>
      </Select>
    </SelectField>
  )
}
