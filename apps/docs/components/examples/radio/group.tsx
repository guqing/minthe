"use client"

import { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@minthe/ui/radio"

export function RadioGroupDemo() {
  const [value, setValue] = useState<string>("team")

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <RadioGroup
        value={value}
        onValueChange={setValue}
        aria-label="Page visibility"
        className="gap-3"
      >
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="private" />
          Private
        </label>
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="team" />
          Team
        </label>
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="public" />
          Public
        </label>
      </RadioGroup>
      <span className="text-meta-sm text-muted-foreground">
        Selected: {value}
      </span>
    </div>
  )
}
