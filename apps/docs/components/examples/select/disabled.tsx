"use client"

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

export function SelectDisabledDemo() {
  return (
    <Select items={frameworks} defaultValue="next" disabled>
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
  )
}
