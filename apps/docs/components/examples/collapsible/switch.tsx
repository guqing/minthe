"use client"

import { useState } from "react"
import {
  Collapsible,
  CollapsiblePanel,
} from "@minthe/ui/collapsible"
import { Input } from "@minthe/ui/input"
import { Switch } from "@minthe/ui/switch"

export function CollapsibleSwitchDemo() {
  const [enabled, setEnabled] = useState(true)

  return (
    <Collapsible
      className="w-full max-w-90 overflow-hidden rounded-box-6 bg-surface-main-surface-1 shadow-weak forced-colors:border"
      open={enabled}
    >
      <div className="flex items-center gap-2.5 px-4 py-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-13-bold text-text-main-strong">
            Password protection
          </span>
          <span className="text-13-regular text-text-main-base">
            Readers need a password to view pages.
          </span>
        </div>
        <Switch
          aria-label="Password protection"
          checked={enabled}
          onCheckedChange={(checked) => setEnabled(checked)}
          size="small"
        />
      </div>
      <CollapsiblePanel>
        <div className="px-4 pb-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-13-bold text-text-main-strong">Password</span>
            <Input type="password" />
          </label>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  )
}
