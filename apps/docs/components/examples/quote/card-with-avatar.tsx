"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@minthe/ui/avatar"
import { Quote, QuoteAttribution, QuoteText } from "@minthe/ui/quote"

const AVATAR =
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=128&h=128&fit=crop&dpr=2&q=80"

export function QuoteCardWithAvatarDemo() {
  return (
    <Quote className="w-full max-w-120" variant="card">
      <QuoteText>Our docs are the first thing customers mention.</QuoteText>
      <QuoteAttribution>
        <Avatar aria-hidden="true" size="sm">
          <AvatarImage src={AVATAR} />
          <AvatarFallback>Maya Chen</AvatarFallback>
        </Avatar>
        Maya Chen
      </QuoteAttribution>
    </Quote>
  )
}
