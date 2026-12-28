"use client";

import { OTPInput } from "@minthe-ui/ui/otp-input";
import { Tooltip } from "@minthe-ui/ui/tooltip";

const LabeledExample = () => (
  <OTPInput.Root length={6} name="code">
    <OTPInput.Header>
      <OTPInput.Label>Verification code</OTPInput.Label>
      <Tooltip.Info>Codes expire after 10 minutes</Tooltip.Info>
    </OTPInput.Header>
    <OTPInput.Group size="base">
      <OTPInput.Slot />
      <OTPInput.Slot />
      <OTPInput.Slot />
      <OTPInput.Separator />
      <OTPInput.Slot />
      <OTPInput.Slot />
      <OTPInput.Slot />
    </OTPInput.Group>
    <OTPInput.Description>
      Enter the 6-digit code we emailed you.
    </OTPInput.Description>
  </OTPInput.Root>
);

export default LabeledExample;