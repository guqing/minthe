"use client"

import * as React from "react"
import { Label } from "@minthe/ui/label"
import {
  NumberInput,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputInput,
  NumberInputScrubArea,
} from "@minthe/ui/number-input"

export function NumberInputScrubAreaDemo() {
  const [amount, setAmount] = React.useState<number | null>(100)

  return (
    <div className="flex w-60 flex-col gap-3">
      <NumberInput
        defaultValue={100}
        onValueChange={setAmount}
        min={0}
        max={1000}
      >
        <NumberInputScrubArea>
          <Label htmlFor="demo-amount" className="cursor-ew-resize">
            Amount
          </Label>
        </NumberInputScrubArea>
        <NumberInputGroup>
          <NumberInputDecrement />
          <NumberInputInput id="demo-amount" />
          <NumberInputIncrement />
        </NumberInputGroup>
      </NumberInput>
      <p className="text-meta-sm text-muted-foreground">
        Amount: {amount ?? "empty"} · drag the label to scrub.
      </p>
    </div>
  )
}
