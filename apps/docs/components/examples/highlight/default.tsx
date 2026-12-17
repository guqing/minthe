"use client"

import { Highlight } from "@minthe/ui/highlight"

export function HighlightDefaultDemo() {
  return (
    <p className="max-w-xl text-body text-foreground">
      The default highlight marks{" "}
      <Highlight>a key phrase</Highlight> without changing its meaning.
    </p>
  )
}
