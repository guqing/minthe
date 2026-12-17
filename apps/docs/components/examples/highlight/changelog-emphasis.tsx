"use client"

import { Highlight } from "@minthe/ui/highlight"

export function HighlightChangelogEmphasisDemo() {
  return (
    <p className="max-w-xl text-body text-foreground">
      This release removes the legacy API.{" "}
      <Highlight color="destructive" background="destructive">
        Migrate before v2
      </Highlight>
      .
    </p>
  )
}
