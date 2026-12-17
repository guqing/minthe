"use client"

import { Highlight } from "@minthe/ui/highlight"

export function HighlightInlineDemo() {
  return (
    <div className="flex max-w-xl flex-col gap-3 text-body text-foreground">
      <p>
        Use{" "}
        <Highlight color="brand" background="none">
          background=&quot;none&quot;
        </Highlight>{" "}
        when the phrase only needs a color change.
      </p>
      <p>
        <Highlight color="info" background="none">
          Inline note
        </Highlight>{" "}
        blends into running text without adding a second surface.
      </p>
    </div>
  )
}
