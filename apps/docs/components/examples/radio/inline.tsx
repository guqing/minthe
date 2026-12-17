"use client"

import { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@minthe/ui/radio"

export function RadioInlineDemo() {
  const [value, setValue] = useState<string>("editors")

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <RadioGroup
        value={value}
        onValueChange={setValue}
        aria-label="Who can edit"
        className="grid-cols-3"
      >
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="owner" />
          Owner
        </label>
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="editors" />
          Editors
        </label>
        <label className="flex items-center gap-2 text-body">
          <RadioGroupItem value="anyone" />
          Anyone
        </label>
      </RadioGroup>
      <span className="text-meta-sm text-muted-foreground">
        Access: {value}
      </span>
    </div>
  )
}
