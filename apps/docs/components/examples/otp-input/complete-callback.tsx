"use client"

import * as React from "react"
import { Label } from "@minthe/ui/label"
import { OTPInput } from "@minthe/ui/otp-input"

const VALID_CODE = "123456"

export function OTPInputCompleteCallbackDemo() {
  const [value, setValue] = React.useState("")
  const [status, setStatus] = React.useState<"idle" | "verified" | "invalid">(
    "idle"
  )

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="demo-verify-code">Verification code</Label>
      <OTPInput
        id="demo-verify-code"
        length={6}
        value={value}
        className="max-w-xs"
        onValueChange={(next) => {
          setValue(next)
          setStatus("idle")
        }}
        onValueComplete={(code) =>
          setStatus(code === VALID_CODE ? "verified" : "invalid")
        }
      />
      <p className="text-meta-sm text-muted-foreground">
        {status === "verified"
          ? "Verified."
          : status === "invalid"
            ? "Invalid code. Try 123456."
            : "Enter the 6-digit code. Try 123456."}
      </p>
    </div>
  )
}
