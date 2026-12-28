"use client";

import { useState } from "react";
import {
  OTPInput,
  OTPInputDescription,
  OTPInputError,
  OTPInputGroup,
  OTPInputHeader,
  OTPInputLabel,
  OTPInputSeparator,
  OTPInputSlot,
} from "@minthe-ui/ui/otp-input";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

export function OTPInputPlayground() {
  const [size, setSize] = useState<"base" | "small">("base");
  const [separator, setSeparator] = useState(true);
  const [invalid, setInvalid] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const code = [
    'import { OTPInput } from "@minthe-ui/ui/otp-input"',
    "",
    '<OTPInput length={6} name="code">',
    "  <OTPInputHeader>",
    "    <OTPInputLabel>Verification code</OTPInputLabel>",
    "  </OTPInputHeader>",
    `  <OTPInputGroup size="${size}">`,
    "    <OTPInputSlot />",
    "    <OTPInputSlot />",
    "    <OTPInputSlot />",
    "    <OTPInputSeparator />",
    "    <OTPInputSlot />",
    "    <OTPInputSlot />",
    "    <OTPInputSlot />",
    "  </OTPInputGroup>",
    "  <OTPInputDescription>Enter the 6-digit code we emailed you.</OTPInputDescription>",
    "</OTPInput>",
  ].join("\n");

  return (
    <PlaygroundPanel
      ariaLabel="OTP input playground preview"
      code={code}
      preview={
        <OTPInput length={6} name="code" disabled={disabled} invalid={invalid}>
          <OTPInputHeader>
            <OTPInputLabel>Verification code</OTPInputLabel>
          </OTPInputHeader>
          <OTPInputGroup size={size}>
            <OTPInputSlot />
            <OTPInputSlot />
            <OTPInputSlot />
            {separator ? <OTPInputSeparator /> : null}
            <OTPInputSlot />
            <OTPInputSlot />
            <OTPInputSlot />
          </OTPInputGroup>
          <OTPInputDescription>
            Enter the 6-digit code we emailed you.
          </OTPInputDescription>
          {invalid ? (
            <OTPInputError match>That code is wrong. Try again.</OTPInputError>
          ) : null}
        </OTPInput>
      }
      controls={[
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "base", value: "base" },
            { label: "small", value: "small" },
          ],
          onChange: (value) => setSize(value as "base" | "small"),
        },
        {
          type: "switch",
          label: "separator",
          checked: separator,
          onChange: setSeparator,
        },
        {
          type: "switch",
          label: "invalid",
          checked: invalid,
          onChange: setInvalid,
        },
        {
          type: "switch",
          label: "disabled",
          checked: disabled,
          onChange: setDisabled,
        },
      ]}
    />
  );
}
