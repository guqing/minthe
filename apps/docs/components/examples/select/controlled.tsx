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

export function SelectControlledDemo() {
  const [framework, setFramework] = React.useState<string | null>("next")

  return (
    <div className="flex flex-col items-start gap-2">
      <Select
        items={frameworks}
        value={framework}
        onValueChange={(value) => setFramework(value)}
      >
        <SelectTrigger aria-label="Framework" className="w-56">
          <SelectValue placeholder="Choose framework" />
        </SelectTrigger>
        <SelectContent>
          {frameworks.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-meta-sm text-muted-foreground">
        Selected: {framework ?? "none"}
      </p>
    </div>
  )
}
