"use client"

import { ArrowUpRight, BookOpen, Mail } from "lucide-react"
import { Link } from "@minthe/ui/link"

export function LinkDemo() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Link href="/docs/getting-started">Read the quickstart</Link>
      <Link href="/docs/api" iconLeft={<BookOpen />}>
        API reference
      </Link>
      <Link href="https://example.com" external iconRight={<ArrowUpRight />}>
        External guide
      </Link>
      <Link href="mailto:hello@example.com" iconLeft={<Mail />}>
        Email support
      </Link>
    </div>
  )
}

export function LinkExternalDemo() {
  return (
    <Link href="https://example.com" external>
      opens in a new tab
    </Link>
  )
}

export function LinkInlineDemo() {
  return (
    <p className="max-w-md text-body-lg text-muted-foreground">
      Learn more in the{" "}
      <Link href="/docs/components/button" className="align-baseline">
        Button documentation
      </Link>{" "}
      or read the release notes.
    </p>
  )
}
