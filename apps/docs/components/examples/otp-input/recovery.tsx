"use client";

import { OTPInput } from "@minthe-ui/ui/otp-input";

const RecoveryExample = () => (
  <OTPInput.Root
    length={8}
    name="recovery-code"
    normalizeValue={(value) => value.toUpperCase()}
    validationType="alphanumeric"
  >
    <OTPInput.Header>
      <OTPInput.Label>Recovery code</OTPInput.Label>
    </OTPInput.Header>
    <OTPInput.Group size="small">
      <OTPInput.Slot />
      <OTPInput.Slot />
      <OTPInput.Slot />
      <OTPInput.Slot />
      <OTPInput.Separator />
      <OTPInput.Slot />
      <OTPInput.Slot />
      <OTPInput.Slot />
      <OTPInput.Slot />
    </OTPInput.Group>
    <OTPInput.Description>
      Use a code from your saved recovery file.
    </OTPInput.Description>
  </OTPInput.Root>
);

export default RecoveryExample;