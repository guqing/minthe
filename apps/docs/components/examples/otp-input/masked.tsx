"use client"

import * as React from "react"
import { Label } from "@minthe/ui/label"
import { OTPInput } from "@minthe/ui/otp-input"

export function OTPInputMaskedDemo() {
  const [complete, setComplete] = React.useState(false)

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="demo-recovery-code">Recovery code</Label>
      <OTPInput
        id="demo-recovery-code"
        length={6}
        validationType="alphanumeric"
        mask
        className="max-w-xs"
        onValueChange={() => setComplete(false)}
        onValueComplete={() => setComplete(true)}
      />
      <p className="text-meta-sm text-muted-foreground">
        {complete
          ? "Recovery code ready."
          : "Letters and numbers are accepted, and every slot is masked."}
      </p>
    </div>
  )
}
