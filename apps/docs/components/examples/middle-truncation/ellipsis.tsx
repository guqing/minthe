"use client"

import { MiddleTruncation } from "@minthe/ui/middle-truncation"

export function MiddleTruncationEllipsisDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-col gap-1">
        <span className="text-meta text-muted-foreground">
          Custom ellipsis
        </span>
        <code className="font-mono text-code-sm">
          <MiddleTruncation
            value="ghp_8fJ2kLmN4pQrStUvWxYz0123456789abcdef"
            start={6}
            end={6}
            ellipsis="..."
          />
        </code>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-meta text-muted-foreground">
          Below threshold
        </span>
        <code className="font-mono text-code-sm">
          <MiddleTruncation value="short-key" start={8} end={8} />
        </code>
      </div>
    </div>
  )
}
