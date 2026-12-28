"use client";

import { OTPInput } from "@minthe-ui/ui/otp-input";

const PinExample = () => (
  <OTPInput.Root length={4} mask name="pin">
    <OTPInput.Header>
      <OTPInput.Label>Preview PIN</OTPInput.Label>
    </OTPInput.Header>
    <OTPInput.Group size="base">
      <OTPInput.Slot />
      <OTPInput.Slot />
      <OTPInput.Slot />
      <OTPInput.Slot />
    </OTPInput.Group>
    <OTPInput.Description>
      Visitors enter it to open password-protected previews.
    </OTPInput.Description>
  </OTPInput.Root>
);

export default PinExample;