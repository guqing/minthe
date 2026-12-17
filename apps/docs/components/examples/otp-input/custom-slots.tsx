"use client"

import * as React from "react"
import { Label } from "@minthe/ui/label"
import {
  OTPInput,
  OTPInputSeparator,
  OTPInputSlot,
} from "@minthe/ui/otp-input"

export function OTPInputCustomSlotsDemo() {
  const [value, setValue] = React.useState("")

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="demo-pin">4-character PIN</Label>
      <OTPInput
        id="demo-pin"
        length={4}
        value={value}
        onValueChange={setValue}
        className="max-w-xs"
      >
        <OTPInputSlot />
        <OTPInputSlot aria-label="Character 2 of 4" />
        <OTPInputSeparator />
        <OTPInputSlot aria-label="Character 3 of 4" />
        <OTPInputSlot aria-label="Character 4 of 4" />
      </OTPInput>
      <p className="text-meta-sm text-muted-foreground">
        Entered: {value || "none"}
      </p>
    </div>
  )
}
