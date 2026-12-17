"use client"

import { OTPInput, OTPInputDescription, OTPInputGroup, OTPInputHeader, OTPInputLabel, OTPInputSeparator, OTPInputSlot } from "@minthe/ui/otp-input"

export function OTPInputRecoveryDemo() {
  return (
    <OTPInput
      length={8}
      name="recovery-code"
      normalizeValue={(value) => value.toUpperCase()}
      validationType="alphanumeric"
    >
      <OTPInputHeader>
        <OTPInputLabel>Recovery code</OTPInputLabel>
      </OTPInputHeader>
      <OTPInputGroup size="small">
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSeparator />
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSlot />
      </OTPInputGroup>
      <OTPInputDescription>
        Use a code from your saved recovery file.
      </OTPInputDescription>
    </OTPInput>
  )
}
