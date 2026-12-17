"use client"

import { NumberInput, NumberInputControl, NumberInputGroup, NumberInputHeader, NumberInputLabel, NumberInputScrubArea } from "@minthe/ui/number-input"

export function NumberInputScrubDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <NumberInput className="w-30" defaultValue={80} max={100} min={0} name="opacity">
        <NumberInputHeader>
          <NumberInputLabel>Opacity</NumberInputLabel>
        </NumberInputHeader>
        <NumberInputGroup size="base">
          <NumberInputControl />
          <NumberInputScrubArea>%</NumberInputScrubArea>
        </NumberInputGroup>
      </NumberInput>
      <NumberInput className="w-30" defaultValue={24} min={0} name="padding">
        <NumberInputHeader>
          <NumberInputLabel>Padding</NumberInputLabel>
        </NumberInputHeader>
        <NumberInputGroup size="base">
          <NumberInputControl />
          <NumberInputScrubArea variant="addon">px</NumberInputScrubArea>
        </NumberInputGroup>
      </NumberInput>
    </div>
  )
}
