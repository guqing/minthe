"use client";

import { NumberInput } from "@minthe-ui/ui/number-input";

const InvalidExample = () => (
  <NumberInput.Root
    allowOutOfRange
    className="w-44"
    defaultValue={0}
    invalid
    min={1}
    name="retries"
  >
    <NumberInput.Header>
      <NumberInput.Label>Webhook retries</NumberInput.Label>
    </NumberInput.Header>
    <NumberInput.Group size="base">
      <NumberInput.Decrement />
      <NumberInput.Control />
      <NumberInput.Increment />
    </NumberInput.Group>
    <NumberInput.Description>
      How often to retry a failed delivery.
    </NumberInput.Description>
    <NumberInput.Error match>Retry at least once.</NumberInput.Error>
  </NumberInput.Root>
);

export default InvalidExample;