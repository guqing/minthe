"use client"

import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@minthe/ui/select"

const frameworks = [
  { label: "Next.js", value: "next" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
]

export function SelectDemo() {
  return (
    <Select items={frameworks} defaultValue="next">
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
  )
}

export function SelectGroupedDemo() {
  return (
    <Select
      items={[
        { label: "Gala", value: "gala" },
        { label: "Fuji", value: "fuji" },
        { label: "Carrot", value: "carrot" },
      ]}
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
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export function SelectControlledDemo() {
  const [framework, setFramework] = useState<string | null>("next")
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
      <span className="text-meta-sm text-muted-foreground">
        Selected: {framework ?? "none"}
      </span>
    </div>
  )
}

export function SelectDisabledDemo() {
  return (
    <Select items={frameworks} defaultValue="next" disabled>
      <SelectTrigger aria-label="Framework" className="w-56">
        <SelectValue placeholder="Choose framework" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="next">Next.js</SelectItem>
        <SelectItem value="remix">Remix</SelectItem>
      </SelectContent>
    </Select>
  )
}
