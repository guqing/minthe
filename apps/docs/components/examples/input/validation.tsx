"use client"

import {
  InputControl,
  InputDescription,
  InputError,
  InputGroup,
  InputHeader,
  InputLabel,
  InputRoot,
} from "@minthe/ui/input"

export function InputValidationDemo() {
  return (
    <InputRoot className="w-full max-w-60" name="email" validationMode="onBlur">
      <InputHeader>
        <InputLabel>Work email</InputLabel>
      </InputHeader>
      <InputGroup size="base">
        <InputControl
          autoComplete="email"
          placeholder="you@company.com"
          required
          type="email"
        />
      </InputGroup>
      <InputDescription>We send the invite to this address.</InputDescription>
      <InputError match="valueMissing">Enter an email to continue.</InputError>
      <InputError match="typeMismatch">Enter a valid email address.</InputError>
    </InputRoot>
  )
}
