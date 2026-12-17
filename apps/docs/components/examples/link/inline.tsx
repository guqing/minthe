"use client"

import { Link } from "@minthe/ui/link"

export function LinkInlineDemo() {
  return (
    <p className="max-w-md text-body-lg text-muted-foreground">
      Learn more in the{" "}
      <Link href="/docs/components/button">Button documentation</Link> or read
      the release notes.
    </p>
  )
}
