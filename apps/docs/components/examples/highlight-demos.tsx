"use client"

import { Highlight } from "@minthe/ui/highlight"

export function HighlightVariantsDemo() {
  return (
    <div className="flex max-w-xl flex-col gap-3 text-body text-foreground">
      <p>
        The default highlight marks{" "}
        <Highlight>a key phrase</Highlight> without changing its meaning.
      </p>
      <p>
        Use <Highlight color="brand" background="brand">brand</Highlight> for
        new features and{" "}
        <Highlight color="destructive" background="destructive">
          destructive
        </Highlight>{" "}
        for breaking changes.
      </p>
      <p>
        <Highlight color="success" background="success">
          Shipped
        </Highlight>{" "}
        and{" "}
        <Highlight color="warning" background="warning">
          planned
        </Highlight>{" "}
        read differently at a glance.
      </p>
      <p>
        <Highlight color="info" background="none">
          Inline link-like highlight
        </Highlight>{" "}
        only changes the text color.
      </p>
    </div>
  )
}
