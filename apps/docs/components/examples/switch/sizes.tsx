"use client"

import { Switch, SwitchThumb } from "@minthe/ui/switch"

export function SwitchSizesDemo() {
  return (
    <div className="flex items-center gap-6">
      <Switch aria-label="Email notifications" defaultChecked size="base">
        <SwitchThumb />
      </Switch>
      <Switch aria-label="Push notifications" defaultChecked size="small">
        <SwitchThumb />
      </Switch>
    </div>
  )
}
