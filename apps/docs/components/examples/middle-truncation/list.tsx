"use client"

import { MiddleTruncation } from "@minthe/ui/middle-truncation"

const items = [
  "sk_sample_51H8xQ2eZvKYlo2C9p4nR7tW3yB6vM1q",
  "docs/api-reference/authentication/sessions",
  "https://cdn.example.com/assets/2026/12/logo-dark.svg",
]

export function MiddleTruncationListDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2 rounded-lg border border-border bg-card p-4">
      {items.map((item) => (
        <code key={item} className="flex min-w-0 font-mono text-code-sm">
          <MiddleTruncation value={item} start={12} end={12} />
        </code>
      ))}
    </div>
  )
}
