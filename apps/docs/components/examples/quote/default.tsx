"use client"

import { Quote } from "@minthe/ui/quote"

export function QuoteDefaultDemo() {
  return (
    <div className="w-full max-w-xl">
      <Quote attribution="Mintlify design principles">
        Documentation is part of the product, not a side effect of shipping.
      </Quote>
    </div>
  )
}
