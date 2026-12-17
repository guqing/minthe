"use client"

import { Divider } from "@minthe/ui/divider"

export function DividerVerticalDemo() {
  return (
    <div className="flex h-8 items-center gap-3">
      <span className="text-body text-foreground">Published</span>
      <Divider orientation="vertical" variant="solid" />
      <span className="text-body text-muted-foreground">Updated 2 min ago</span>
    </div>
  )
}
