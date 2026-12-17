"use client"

import { OTPInput, OTPInputDescription, OTPInputGroup, OTPInputHeader, OTPInputLabel, OTPInputSeparator, OTPInputSlot } from "@minthe/ui/otp-input"
import { TooltipInfo } from "@minthe/ui/tooltip"

export function OTPInputLabeledDemo() {
  return (
    <OTPInput length={6} name="code">
      <OTPInputHeader>
        <OTPInputLabel>Verification code</OTPInputLabel>
        <TooltipInfo>Codes expire after 10 minutes</TooltipInfo>
      </OTPInputHeader>
      <OTPInputGroup size="base">
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSeparator />
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSlot />
      </OTPInputGroup>
      <OTPInputDescription>
        Enter the 6-digit code we emailed you.
      </OTPInputDescription>
    </OTPInput>
  )
}
