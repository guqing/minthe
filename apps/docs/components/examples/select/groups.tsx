"use client"

import { Fragment } from "react"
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

function CountBadge({ count }: { count: number }) {
  return (
    <span className="inline-block max-w-57.5 items-center justify-center rounded-4 bg-surface-main-surface-sunken-1 px-1 py-px align-middle text-13-bold whitespace-nowrap text-text-main-base tabular-nums">
      <span className="truncate px-0.5">{count}</span>
    </span>
  )
}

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
                            <CountBadge count={item.count} />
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
