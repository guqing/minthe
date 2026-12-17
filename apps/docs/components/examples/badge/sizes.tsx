"use client"

import { Badge } from "@minthe/ui/badge"

export function BadgeSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge size="base">Base</Badge>
      <Badge size="small">Small</Badge>
      <Badge variant="secondary" size="base">
        Base
      </Badge>
      <Badge variant="secondary" size="small">
        Small
      </Badge>
    </div>
  )
}
