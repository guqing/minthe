"use client"

import { ConditionalContent } from "@minthe/ui/conditional-content"

export function ConditionalContentDefaultDemo() {
  return (
    <div className="w-full max-w-xl">
      <ConditionalContent>
        <p>This paragraph only renders for readers in the beta program.</p>
      </ConditionalContent>
    </div>
  )
}
