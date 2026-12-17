"use client"

import { Button } from "@minthe/ui/button"
import { Frame } from "@minthe/ui/frame"

export function FrameDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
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
      <Frame>
        <div className="flex h-28 items-center justify-center rounded-md border border-dashed border-border text-meta-sm text-muted-foreground">
          Screenshot or video placeholder
        </div>
      </Frame>
    </div>
  )
}
