"use client"

import { Spinner } from "@minthe/ui/spinner"

export function SpinnerInlineDemo() {
  return (
    <div className="flex flex-col gap-3 text-body text-muted-foreground">
      <span className="flex items-center gap-2">
        <Spinner aria-label="Loading workspace" />
        Loading workspace…
      </span>
      <span className="flex items-center gap-2">
        <Spinner className="size-3.5" aria-label="Saving changes" />
        Saving changes…
      </span>
    </div>
  )
}
