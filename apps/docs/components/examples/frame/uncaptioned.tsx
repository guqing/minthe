"use client"

import { Frame } from "@minthe/ui/frame"

export function FrameUncaptionedDemo() {
  return (
    <div className="w-full max-w-xl">
      <Frame>
        <div className="flex h-28 items-center justify-center rounded-md border border-dashed border-border text-meta-sm text-muted-foreground">
          Screenshot or video placeholder
        </div>
      </Frame>
    </div>
  )
}
