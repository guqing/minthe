"use client"

import { ConditionalContent } from "@minthe/ui/conditional-content"

export function ConditionalContentDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <ConditionalContent>
        <p className="text-body text-foreground">
          This paragraph only renders for readers in the beta program.
        </p>
      </ConditionalContent>
      <ConditionalContent label="Internal only" audience="Enterprise plan">
        <p className="text-body text-foreground">
          The entire block is visible only to Enterprise workspaces.
        </p>
      </ConditionalContent>
      <ConditionalContent label={null} audience={null}>
        <p className="text-body text-foreground">
          Striped block without a header row.
        </p>
      </ConditionalContent>
    </div>
  )
}
