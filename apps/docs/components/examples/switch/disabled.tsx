"use client"

import { Switch } from "@minthe/ui/switch"

export function SwitchDisabledDemo() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-3 text-body">
        <Switch disabled aria-label="Disabled off" />
        Disabled off
      </label>
      <label className="flex items-center gap-3 text-body">
        <Switch defaultChecked disabled aria-label="Disabled on" />
        Disabled on
      </label>
    </div>
  )
}
