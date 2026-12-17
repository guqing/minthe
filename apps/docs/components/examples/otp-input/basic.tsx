"use client"

import * as React from "react"
import { Label } from "@minthe/ui/label"
import { OTPInput } from "@minthe/ui/otp-input"

export function OTPInputBasicDemo() {
  const [value, setValue] = React.useState("")
  const [complete, setComplete] = React.useState(false)

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="demo-otp">Verification code</Label>
      <OTPInput
        id="demo-otp"
        length={6}
        value={value}
        className="max-w-xs"
        onValueChange={(next) => {
          setValue(next)
          setComplete(false)
        }}
        onValueComplete={() => setComplete(true)}
      />
      <p className="text-meta-sm text-muted-foreground">
        {complete
          ? `Code complete: ${value}`
          : "Enter the 6-digit code we sent to your device."}
      </p>
    </div>
  )
}
