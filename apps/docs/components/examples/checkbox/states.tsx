"use client"

import { Checkbox } from "@minthe/ui/checkbox"

export function CheckboxStatesDemo() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-2 text-body">
        <Checkbox defaultChecked />
        Enabled by default
      </label>
      <label className="flex items-center gap-2 text-body">
        <Checkbox disabled />
        Disabled unchecked
      </label>
      <label className="flex items-center gap-2 text-body">
        <Checkbox defaultChecked disabled />
        Disabled checked
      </label>
      <label className="flex items-center gap-2 text-body">
        <Checkbox aria-invalid />
        Invalid
      </label>
    </div>
  )
}
