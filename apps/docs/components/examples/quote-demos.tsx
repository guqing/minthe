"use client"

import { Quote } from "@minthe/ui/quote"

export function QuoteVariantsDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <Quote variant="rule" attribution="Mintlify design principles">
        Documentation is part of the product, not a side effect of shipping.
      </Quote>
      <Quote variant="card" attribution="Ada Lovelace">
        That brain of mine is something more than merely mortal; as time will
        show.
      </Quote>
      <Quote variant="ornament" attribution="Grace Hopper">
        The most dangerous phrase in the language is, &ldquo;We have always
        done it this way.&rdquo;
      </Quote>
    </div>
  )
}
