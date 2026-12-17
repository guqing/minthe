"use client"

import { Input } from "@minthe/ui/input"
import { Label } from "@minthe/ui/label"

export function LabelDisabledDemo() {
  return (
    <div
      className="group flex w-full max-w-sm flex-col gap-2"
      data-disabled="true"
    >
      <Label htmlFor="label-disabled-workspace">Workspace name</Label>
      <Input id="label-disabled-workspace" defaultValue="素笺" disabled />
    </div>
  )
}
