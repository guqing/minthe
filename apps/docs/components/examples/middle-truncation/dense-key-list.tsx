"use client"

import { MiddleTruncation } from "@minthe/ui/middle-truncation"

const keys = [
  "sk_sample_51H8xQ2eZvKYlo2C9p4nR7tW3yB6vM1q",
  "sk_sample_27F9bT3cVnXr8LmK4jHq0PzW5sYd",
  "pk_sample_83D6gU1aQwEr7TyI2oPf9JkL4zXc",
  "rk_sample_15M7nB4vCxZs9AsD2fGh6JkL0qWe",
]

export function MiddleTruncationDenseKeyListDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2 rounded-lg border border-border bg-card p-4">
      {keys.map((key) => (
        <code key={key} className="flex min-w-0 font-mono text-code-sm">
          <MiddleTruncation value={key} start={10} end={10} />
        </code>
      ))}
    </div>
  )
}
