"use client"

import * as React from "react"
import { Label } from "@minthe/ui/label"
import {
  NumberInput,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputInput,
} from "@minthe/ui/number-input"

export function NumberInputFormatDemo() {
  const [value, setValue] = React.useState<number | null>(1250)

  return (
    <div className="flex w-60 flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="demo-budget">Monthly budget</Label>
        <NumberInput
          id="demo-budget"
          defaultValue={1250}
          onValueChange={setValue}
          min={0}
          max={10000}
          step={50}
          largeStep={500}
          format={{ style: "currency", currency: "USD" }}
        >
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputInput />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
      </div>
      <p className="text-meta-sm text-muted-foreground">
        Value: {value ?? "empty"}
      </p>
    </div>
  )
}
