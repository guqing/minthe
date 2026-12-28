"use client"

import * as React from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@minthe-ui/ui/select"

const produce = [
  { label: "Gala", value: "gala" },
  { label: "Fuji", value: "fuji" },
  { label: "Carrot", value: "carrot" },
  { label: "Broccoli", value: "broccoli" },
]

export function SelectGroupedDemo() {
  const [selected, setSelected] = React.useState<string | null>("gala")
  const label =
    produce.find((item) => item.value === selected)?.label ?? "none"

  return (
    <div className="flex flex-col items-start gap-2">
      <Select
        items={produce}
        defaultValue="gala"
        onValueChange={(value) => setSelected(value)}
      >
        <SelectTrigger aria-label="Produce" className="w-56">
          <SelectValue placeholder="Select produce" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruit</SelectLabel>
            <SelectItem value="gala">Gala</SelectItem>
            <SelectItem value="fuji">Fuji</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Vegetable</SelectLabel>
            <SelectItem value="carrot">Carrot</SelectItem>
            <SelectItem value="broccoli">Broccoli</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <p className="text-meta-sm text-muted-foreground">Selected: {label}</p>
    </div>
  )
}
