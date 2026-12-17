"use client"

import * as React from "react"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@minthe/ui/field"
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

export function SelectFormFieldDemo() {
  const [selected, setSelected] = React.useState<string | null>("next")
  const label =
    frameworks.find((framework) => framework.value === selected)?.label ??
    "none"

  return (
    <div className="flex w-64 flex-col gap-2">
      <Field>
        <FieldLabel htmlFor="select-framework">Framework</FieldLabel>
        <Select
          items={frameworks}
          defaultValue="next"
          onValueChange={(value) => setSelected(value)}
        >
          <SelectTrigger id="select-framework">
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
        <FieldDescription>Used for build presets.</FieldDescription>
      </Field>
      <p className="text-meta-sm text-muted-foreground">Selected: {label}</p>
    </div>
  )
}
