"use client";

import { NumberInput } from "@minthe-ui/ui/number-input";

const ScrubExample = () => (
  <div className="flex flex-wrap justify-center gap-4">
    <NumberInput.Root
      className="w-30"
      defaultValue={80}
      max={100}
      min={0}
      name="opacity"
    >
      <NumberInput.Header>
        <NumberInput.Label>Opacity</NumberInput.Label>
      </NumberInput.Header>
      <NumberInput.Group size="base">
        <NumberInput.Control />
        <NumberInput.ScrubArea>%</NumberInput.ScrubArea>
      </NumberInput.Group>
    </NumberInput.Root>
    <NumberInput.Root className="w-30" defaultValue={24} min={0} name="padding">
      <NumberInput.Header>
        <NumberInput.Label>Padding</NumberInput.Label>
      </NumberInput.Header>
      <NumberInput.Group size="base">
        <NumberInput.Control />
        <NumberInput.ScrubArea variant="addon">px</NumberInput.ScrubArea>
      </NumberInput.Group>
    </NumberInput.Root>
  </div>
);

export default ScrubExample;