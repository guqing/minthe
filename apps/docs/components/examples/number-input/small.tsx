"use client"

import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputGroup, NumberInputHeader, NumberInputIncrement, NumberInputLabel } from "@minthe/ui/number-input"

export function NumberInputSmallDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-4">
      <NumberInput className="w-36" defaultValue={3} min={1} name="seats">
        <NumberInputHeader>
          <NumberInputLabel>Seats</NumberInputLabel>
        </NumberInputHeader>
        <NumberInputGroup size="base">
          <NumberInputDecrement />
          <NumberInputControl />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>
      <NumberInput className="w-36" defaultValue={3} min={1} name="seats-small">
        <NumberInputHeader>
          <NumberInputLabel>Seats</NumberInputLabel>
        </NumberInputHeader>
        <NumberInputGroup size="small">
          <NumberInputDecrement />
          <NumberInputControl />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>
    </div>
  )
}
