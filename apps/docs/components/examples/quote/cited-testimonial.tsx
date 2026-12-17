"use client"

import { Quote } from "@minthe/ui/quote"

export function QuoteCitedTestimonialDemo() {
  return (
    <div className="w-full max-w-xl">
      <Quote
        variant="card"
        attribution="Ada Lovelace"
        cite="https://example.com/letters"
      >
        Documentation is part of the product, not a side effect of shipping.
      </Quote>
    </div>
  )
}
