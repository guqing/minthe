"use client"

import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputDescription, NumberInputError, NumberInputGroup, NumberInputHeader, NumberInputIncrement, NumberInputLabel } from "@minthe/ui/number-input"

export function NumberInputInvalidDemo() {
  return (
    <NumberInput
      allowOutOfRange
      className="w-44"
      defaultValue={0}
      invalid
      min={1}
      name="retries"
    >
      <NumberInputHeader>
        <NumberInputLabel>Webhook retries</NumberInputLabel>
      </NumberInputHeader>
      <NumberInputGroup size="base">
        <NumberInputDecrement />
        <NumberInputControl />
        <NumberInputIncrement />
      </NumberInputGroup>
      <NumberInputDescription>
        How often to retry a failed delivery.
      </NumberInputDescription>
      <NumberInputError match>Retry at least once.</NumberInputError>
    </NumberInput>
  )
}
