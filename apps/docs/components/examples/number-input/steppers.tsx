"use client"

import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputDescription, NumberInputGroup, NumberInputHeader, NumberInputIncrement, NumberInputLabel } from "@minthe/ui/number-input"
import { useState } from "react"

const PRICE = 12

export function NumberInputSteppersDemo() {
  const [seats, setSeats] = useState<number | null>(3)

  return (
    <NumberInput
      className="w-36"
      max={50}
      min={1}
      name="seats"
      onValueChange={setSeats}
      value={seats}
    >
      <NumberInputHeader>
        <NumberInputLabel>Editor seats</NumberInputLabel>
      </NumberInputHeader>
      <NumberInputGroup size="base">
        <NumberInputDecrement />
        <NumberInputControl />
        <NumberInputIncrement />
      </NumberInputGroup>
      <NumberInputDescription>
        ${(seats ?? 0) * PRICE} per month
      </NumberInputDescription>
    </NumberInput>
  )
}
