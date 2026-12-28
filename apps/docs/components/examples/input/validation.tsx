"use client";

import { Input } from "@minthe-ui/ui/input";

const ValidationExample = () => (
  <Input.Root className="w-full max-w-60" name="email" validationMode="onBlur">
    <Input.Header>
      <Input.Label>Work email</Input.Label>
    </Input.Header>
    <Input.Group size="base">
      <Input.Control
        autoComplete="email"
        placeholder="you@company.com"
        required
        type="email"
      />
    </Input.Group>
    <Input.Description>We send the invite to this address.</Input.Description>
    <Input.Error match="valueMissing">Enter an email to continue.</Input.Error>
    <Input.Error match="typeMismatch">Enter a valid email address.</Input.Error>
  </Input.Root>
);

export default ValidationExample;