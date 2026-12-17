"use client"

import { ConditionalContent } from "@minthe/ui/conditional-content"

export function ConditionalContentPlanGatedSectionDemo() {
  return (
    <div className="w-full max-w-xl">
      <ConditionalContent label="Enterprise only" audience="Admin">
        <p>Configure SSO in workspace settings before inviting members.</p>
      </ConditionalContent>
    </div>
  )
}
