"use client"

import * as React from "react"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@minthe/ui/field"
import {
  NumberInput,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputInput,
} from "@minthe/ui/number-input"

export function NumberInputFieldDemo() {
  const [quantity, setQuantity] = React.useState<number | null>(1)

  return (
    <div className="flex w-60 flex-col gap-2">
      <Field>
        <FieldLabel htmlFor="demo-quantity">Quantity</FieldLabel>
        <NumberInput
          id="demo-quantity"
          defaultValue={1}
          onValueChange={setQuantity}
          min={1}
        >
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputInput />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
        <FieldDescription>At least 1 seat is required.</FieldDescription>
      </Field>
      <p className="text-meta-sm text-muted-foreground">
        Quantity: {quantity ?? "empty"}
      </p>
    </div>
  )
}
