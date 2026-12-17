"use client"

import { ConditionalContent } from "@minthe/ui/conditional-content"

export function ConditionalContentPlanGatedSectionDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <p className="text-body text-muted-foreground">
        Local development works on every plan, including the free tier.
      </p>
      <ConditionalContent label="Enterprise only">
        <p>
          This step is available on the Enterprise plan only. Configure SSO in
          workspace settings before inviting members.
        </p>
      </ConditionalContent>
    </div>
  )
}
