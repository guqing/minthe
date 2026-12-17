"use client"

import { ArrowUpRight, BookOpen, Mail } from "lucide-react"
import { Link } from "@minthe/ui/link"

export function LinkDefaultDemo() {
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
