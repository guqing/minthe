"use client"

import { Quote } from "@minthe/ui/quote"

export function QuoteCiteDemo() {
  return (
    <div className="w-full max-w-xl">
      <Quote
        variant="rule"
        attribution="Mintlify docs style guide"
        cite="https://mintlify.com/docs"
      >
        Write for the reader who arrives with a specific question and leaves
        with a working example.
      </Quote>
    </div>
  )
}
