"use client"

import { ConditionalContent } from "@minthe/ui/conditional-content"

export function ConditionalContentLabeledDemo() {
  return (
    <div className="w-full max-w-xl">
      <ConditionalContent label="Internal only" audience="Enterprise plan">
        <p>The entire block is visible only to Enterprise workspaces.</p>
      </ConditionalContent>
    </div>
  )
}
