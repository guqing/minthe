"use client"

import { Quote, QuoteAttribution, QuoteText } from "@minthe/ui/quote"

export function QuoteRuleDemo() {
  return (
    <Quote className="w-full max-w-120">
      <QuoteText>Write the docs you wish you had on day one.</QuoteText>
      <QuoteAttribution>Maya Chen, Acme</QuoteAttribution>
    </Quote>
  )
}
