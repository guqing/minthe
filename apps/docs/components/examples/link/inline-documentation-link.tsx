"use client"

import { Link } from "@minthe/ui/link"

export function LinkInlineDocumentationDemo() {
  return (
    <p className="max-w-md text-body-lg text-muted-foreground">
      When you need scanning order, see the{" "}
      <Link href="/docs/components/list">List documentation</Link> before
      writing custom markup.
    </p>
  )
}
