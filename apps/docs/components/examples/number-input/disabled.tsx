"use client"

import { Label } from "@minthe/ui/label"
import {
  NumberInput,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputInput,
} from "@minthe/ui/number-input"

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
