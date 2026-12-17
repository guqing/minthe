"use client"

import { Input } from "@minthe/ui/input"
import { Label } from "@minthe/ui/label"

export function LabelRequiredDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="label-required-name">
        Site name
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      </Label>
      <Input
        id="label-required-name"
        required
        placeholder="素笺"
        aria-describedby="label-required-hint"
      />
      <span
        id="label-required-hint"
        className="text-meta-sm text-muted-foreground"
      >
        Required. Shown in the browser tab.
      </span>
    </div>
  )
}
