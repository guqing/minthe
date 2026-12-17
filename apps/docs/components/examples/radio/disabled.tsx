"use client"

import { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@minthe/ui/radio"

export function RadioDisabledDemo() {
  const [value, setValue] = useState<string>("starter")

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <RadioGroup
        value={value}
        onValueChange={setValue}
        aria-label="Plan"
        className="gap-3"
      >
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="starter" />
          Starter
        </label>
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="team" />
          Team
        </label>
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="enterprise" disabled />
          Enterprise
        </label>
      </RadioGroup>
      <RadioGroup
        defaultValue="private"
        disabled
        aria-label="Disabled visibility"
        className="gap-3"
      >
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="private" />
          Private
        </label>
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="public" />
          Public
        </label>
      </RadioGroup>
      <span className="text-meta-sm text-muted-foreground">
        Selected plan: {value}
      </span>
    </div>
  )
}
