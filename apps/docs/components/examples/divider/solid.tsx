"use client"

import { Divider } from "@minthe/ui/divider"

export function DividerSolidDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <p className="text-body text-foreground">Content above the divider.</p>
      <Divider variant="solid" />
      <p className="text-body text-muted-foreground">
        Content below the divider.
      </p>
    </div>
  )
}
