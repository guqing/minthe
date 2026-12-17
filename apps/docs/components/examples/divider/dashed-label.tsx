"use client"

import { Divider } from "@minthe/ui/divider"

export function DividerDashedLabelDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <p className="text-body text-foreground">Sign in with your work email.</p>
      <Divider variant="dashed">continue with</Divider>
      <p className="text-body text-muted-foreground">
        Use a single sign-on provider instead.
      </p>
    </div>
  )
}
