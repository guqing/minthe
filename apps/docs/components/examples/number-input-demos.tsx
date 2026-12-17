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

export function NumberInputDemo() {
  const [value, setValue] = React.useState<number | null>(100)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex w-52 flex-col gap-1.5">
        <Label htmlFor="demo-seats">Seats</Label>
        <NumberInput
          id="demo-seats"
          value={value}
          onValueChange={setValue}
          min={0}
          max={50}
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

export function NumberInputDisabledDemo() {
  return (
    <div className="flex w-52 flex-col gap-1.5">
      <Label htmlFor="demo-credits">Credits</Label>
      <NumberInput id="demo-credits" defaultValue={12} disabled>
        <NumberInputGroup>
          <NumberInputDecrement />
          <NumberInputInput />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>
    </div>
  )
}
