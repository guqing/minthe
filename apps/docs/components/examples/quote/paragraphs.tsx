"use client"

import { Quote, QuoteAttribution, QuoteText } from "@minthe/ui/quote"

export function QuoteParagraphsDemo() {
  return (
    <Quote className="w-full max-w-120" variant="card">
      <QuoteText cite="https://mintlify.com/blog/docs-as-product">
        <p>Treat your docs as a product.</p>
        <p>Measure who reads them and where they stop.</p>
      </QuoteText>
      <QuoteAttribution>
        <cite>Docs as a product</cite>, Mintlify blog
      </QuoteAttribution>
    </Quote>
  )
}
