"use client"

import { useState } from "react"
import { Switch } from "@minthe/ui/switch"

export function SwitchSizesDemo() {
  const [checked, setChecked] = useState(true)

  return (
    <div className="flex flex-wrap items-center gap-6">
      <label className="flex items-center gap-3 text-body">
        <Switch
          checked={checked}
          onCheckedChange={setChecked}
          aria-label="Default size"
        />
        default
      </label>
      <label className="flex items-center gap-3 text-body">
        <Switch
          size="sm"
          checked={checked}
          onCheckedChange={setChecked}
          aria-label="Small size"
        />
        sm
      </label>
    </div>
  )
}
