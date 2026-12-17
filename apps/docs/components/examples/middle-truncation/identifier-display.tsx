"use client"

import { MiddleTruncation } from "@minthe/ui/middle-truncation"

export function MiddleTruncationIdentifierDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-col gap-1">
        <span className="text-meta text-muted-foreground">Webhook secret</span>
        <code className="font-mono text-code-sm">
          <MiddleTruncation
            value="whsec_9dK4mN2pQ7rS1tU5vW8xY3zA6bC0dE"
            start={8}
            end={12}
          />
        </code>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-meta text-muted-foreground">Asset URL</span>
        <code className="font-mono text-code-sm">
          <MiddleTruncation
            value="https://cdn.example.com/docs/2026/12/guide.pdf"
            start={16}
            end={14}
          />
        </code>
      </div>
    </div>
  )
}
