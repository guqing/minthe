"use client"

import { Button } from "@minthe/ui/button"
import { Frame } from "@minthe/ui/frame"

export function FrameDefaultDemo() {
  return (
    <div className="w-full max-w-xl">
      <Frame caption="Example: search field with keyboard shortcut">
        <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3 py-2 shadow-weak">
          <span className="text-body text-muted-foreground">
            Search documentation…
          </span>
          <Button variant="secondary" size="small">
            ⌘K
          </Button>
        </div>
      </Frame>
    </div>
  )
}
