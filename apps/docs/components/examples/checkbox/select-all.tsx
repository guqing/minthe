"use client"

import { useState } from "react"
import { Checkbox } from "@minthe/ui/checkbox"

const options = ["Search indexing", "Comments", "Analytics"]

export function CheckboxSelectAllDemo() {
  const [selected, setSelected] = useState<string[]>(["Search indexing"])
  const all = selected.length === options.length
  const some = selected.length > 0 && !all

  function toggleAll(checked: boolean) {
    setSelected(checked ? options : [])
  }

  function toggle(option: string, checked: boolean) {
    setSelected((current) =>
      checked
        ? [...current, option]
        : current.filter((item) => item !== option)
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-center gap-2 text-body">
        <Checkbox
          checked={all}
          indeterminate={some}
          onCheckedChange={toggleAll}
        />
        Enable all features
      </label>
      <div className="flex flex-col gap-2 pl-6">
        {options.map((option) => (
          <label key={option} className="flex items-center gap-2 text-body">
            <Checkbox
              checked={selected.includes(option)}
              onCheckedChange={(checked) => toggle(option, checked)}
            />
            {option}
          </label>
        ))}
      </div>
      <span className="pl-6 text-meta-sm text-muted-foreground">
        {selected.length} of {options.length} enabled
      </span>
    </div>
  )
}
