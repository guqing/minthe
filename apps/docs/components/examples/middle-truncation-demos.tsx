"use client"

import { MiddleTruncation } from "@minthe/ui/middle-truncation"

export function MiddleTruncationDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-col gap-1">
        <span className="text-meta text-muted-foreground">API key</span>
        <code className="font-mono text-code-sm">
          <MiddleTruncation
            value="sk_sample_51H8xQ2eZvKYlo2C9p4nR7tW3yB6vM1q"
            start={10}
            end={8}
          />
        </code>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-meta text-muted-foreground">File path</span>
        <code className="font-mono text-code-sm">
          <MiddleTruncation
            value="/Users/guqing/workspace/repos/github.com/guqing/minthe/packages/ui/src/components/ui/accordion.tsx"
            start={18}
            end={24}
          />
        </code>
      </div>
    </div>
  )
}

export function MiddleTruncationListDemo() {
  const items = [
    "sk_sample_51H8xQ2eZvKYlo2C9p4nR7tW3yB6vM1q",
    "docs/api-reference/authentication/sessions",
    "https://cdn.example.com/assets/2026/12/logo-dark.svg",
  ]

  return (
    <div className="flex w-full max-w-md flex-col gap-2 rounded-lg border border-border bg-card p-4">
      {items.map((item) => (
        <code
          key={item}
          className="flex min-w-0 font-mono text-code-sm"
        >
          <MiddleTruncation value={item} start={12} end={12} />
        </code>
      ))}
    </div>
  )
}
