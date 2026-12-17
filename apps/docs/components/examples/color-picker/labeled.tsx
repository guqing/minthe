"use client"

import { ColorPicker, ColorPickerControl, ColorPickerDescription, ColorPickerGroup, ColorPickerHeader, ColorPickerLabel, ColorPickerPortal, ColorPickerPositioner, ColorPickerPopup, ColorPickerSwatch } from "@minthe/ui/color-picker"

export function ColorPickerLabeledDemo() {
  return (
    <ColorPicker className="w-60" defaultValue="rgb(37 99 235)" name="brand">
      <ColorPickerHeader>
        <ColorPickerLabel>Brand color</ColorPickerLabel>
      </ColorPickerHeader>
      <ColorPickerGroup size="base">
        <ColorPickerControl placeholder="2563EB" />
        <ColorPickerSwatch />
      </ColorPickerGroup>
      <ColorPickerDescription>
        Hex, rgb(), hsl(), or a name
      </ColorPickerDescription>
      <ColorPickerPortal>
        <ColorPickerPositioner>
          <ColorPickerPopup />
        </ColorPickerPositioner>
      </ColorPickerPortal>
    </ColorPicker>
  )
}
