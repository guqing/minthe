"use client"

import { ConditionalContent } from "@minthe/ui/conditional-content"

export function ConditionalContentHeaderlessDemo() {
  return (
    <div className="w-full max-w-xl">
      <ConditionalContent label={null} audience={null}>
        <p>Striped block without a header row.</p>
      </ConditionalContent>
    </div>
  )
}
