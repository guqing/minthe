"use client";

import { NumberInput } from "@minthe-ui/ui/number-input";

const SmallExample = () => (
  <div className="flex flex-wrap items-end justify-center gap-4">
    <NumberInput.Root className="w-36" defaultValue={3} min={1} name="seats">
      <NumberInput.Header>
        <NumberInput.Label>Seats</NumberInput.Label>
      </NumberInput.Header>
      <NumberInput.Group size="base">
        <NumberInput.Decrement />
        <NumberInput.Control />
        <NumberInput.Increment />
      </NumberInput.Group>
    </NumberInput.Root>
    <NumberInput.Root
      className="w-36"
      defaultValue={3}
      min={1}
      name="seats-small"
    >
      <NumberInput.Header>
        <NumberInput.Label>Seats</NumberInput.Label>
      </NumberInput.Header>
      <NumberInput.Group size="small">
        <NumberInput.Decrement />
        <NumberInput.Control />
        <NumberInput.Increment />
      </NumberInput.Group>
    </NumberInput.Root>
  </div>
);

export default SmallExample;