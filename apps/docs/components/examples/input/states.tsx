"use client"

import { Input } from "@minthe/ui/input"

export function InputStatesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input defaultValue="素笺" disabled aria-label="Disabled field" />
      <Input
        defaultValue="proj_8f2a"
        readOnly
        font="code"
        aria-label="Read-only identifier"
      />
      <Input placeholder="Required field" aria-invalid aria-label="Invalid field" />
    </div>
  )
}
