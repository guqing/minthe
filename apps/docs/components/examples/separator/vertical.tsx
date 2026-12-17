"use client"

import { Kbd } from "@minthe/ui/kbd"
import { Separator } from "@minthe/ui/separator"

export function SeparatorVerticalDemo() {
  return (
    <div className="flex h-8 items-center gap-3">
      <span className="text-body">Left</span>
      <Separator orientation="vertical" />
      <span className="text-body">Right</span>
      <Separator orientation="vertical" />
      <Kbd>Esc</Kbd>
    </div>
  )
}
