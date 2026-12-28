"use client";

import { NumberInput } from "@minthe-ui/ui/number-input";
import { useState } from "react";

const PRICE = 12;

const SteppersExample = () => {
  const [seats, setSeats] = useState<number | null>(3);

  return (
    <NumberInput.Root
      className="w-36"
      max={50}
      min={1}
      name="seats"
      onValueChange={setSeats}
      value={seats}
    >
      <NumberInput.Header>
        <NumberInput.Label>Editor seats</NumberInput.Label>
      </NumberInput.Header>
      <NumberInput.Group size="base">
        <NumberInput.Decrement />
        <NumberInput.Control />
        <NumberInput.Increment />
      </NumberInput.Group>
      <NumberInput.Description>
        ${(seats ?? 0) * PRICE} per month
      </NumberInput.Description>
    </NumberInput.Root>
  );
};

export default SteppersExample;