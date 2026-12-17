"use client"

import {
  ConditionalContent,
  ConditionalContentContent,
  ConditionalContentHeader,
  ConditionalContentTitle,
} from "@minthe/ui/conditional-content"

export function ConditionalContentTitleOnlyDemo() {
  return (
    <ConditionalContent
      aria-labelledby="admins"
      className="w-full max-w-120"
    >
      <ConditionalContentHeader>
        <ConditionalContentTitle id="admins">Admins</ConditionalContentTitle>
      </ConditionalContentHeader>
      <ConditionalContentContent>
        Download invoices from the Billing page.
      </ConditionalContentContent>
    </ConditionalContent>
  )
}
