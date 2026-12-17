"use client"

import { Link } from "@minthe/ui/link"

export function LinkExternalReferenceDemo() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Link href="https://example.com" external>
        Read the changelog on GitHub
      </Link>
      <p className="text-meta-sm text-muted-foreground">
        Opens in a new window.
      </p>
    </div>
  )
}
