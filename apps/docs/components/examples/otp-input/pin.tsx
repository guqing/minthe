"use client"

import { OTPInput, OTPInputDescription, OTPInputGroup, OTPInputHeader, OTPInputLabel, OTPInputSlot } from "@minthe/ui/otp-input"

export function OTPInputPinDemo() {
  return (
    <OTPInput length={4} mask name="pin">
      <OTPInputHeader>
        <OTPInputLabel>Preview PIN</OTPInputLabel>
      </OTPInputHeader>
      <OTPInputGroup size="base">
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSlot />
      </OTPInputGroup>
      <OTPInputDescription>
        Visitors enter it to open password-protected previews.
      </OTPInputDescription>
    </OTPInput>
  )
}
