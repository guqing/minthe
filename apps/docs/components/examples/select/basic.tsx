"use client"

import * as React from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@minthe/ui/select"

const frameworks = [
  { label: "Next.js", value: "next" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
]

export function SelectBasicDemo() {
  const [selected, setSelected] = React.useState<string | null>("next")
  const label =
    frameworks.find((framework) => framework.value === selected)?.label ??
    "none"

  return (
    <div className="flex flex-col items-start gap-2">
      <Select
        items={frameworks}
        defaultValue="next"
        onValueChange={(value) => setSelected(value)}
      >
        <SelectTrigger aria-label="Framework" className="w-56">
          <SelectValue placeholder="Choose framework" />
        </SelectTrigger>
        <SelectContent>
          {frameworks.map((framework) => (
            <SelectItem key={framework.value} value={framework.value}>
              {framework.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-meta-sm text-muted-foreground">Selected: {label}</p>
    </div>
  )
}
