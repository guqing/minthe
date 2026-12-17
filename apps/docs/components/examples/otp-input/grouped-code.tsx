"use client"

import * as React from "react"
import { Label } from "@minthe/ui/label"
import {
  OTPInput,
  OTPInputSeparator,
  OTPInputSlot,
} from "@minthe/ui/otp-input"

export function OTPInputGroupedCodeDemo() {
  const [value, setValue] = React.useState("")

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="demo-grouped-code">Grouped verification code</Label>
      <OTPInput
        id="demo-grouped-code"
        length={6}
        value={value}
        onValueChange={setValue}
        className="max-w-xs"
      >
        <OTPInputSlot />
        <OTPInputSlot aria-label="Character 2 of 6" />
        <OTPInputSlot aria-label="Character 3 of 6" />
        <OTPInputSeparator />
        <OTPInputSlot aria-label="Character 4 of 6" />
        <OTPInputSlot aria-label="Character 5 of 6" />
        <OTPInputSlot aria-label="Character 6 of 6" />
      </OTPInput>
      <p className="text-meta-sm text-muted-foreground">
        {value.length === 6
          ? `Grouped code complete: ${value}`
          : `Enter all 6 digits (${value.length}/6).`}
      </p>
    </div>
  )
}
