"use client"

import * as React from "react"
import { Label } from "@minthe/ui/label"
import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerTrigger,
} from "@minthe/ui/color-picker"

export function ColorPickerUncontrolledDemo() {
  const [value, setValue] = React.useState("#4cbba5")

  return (
    <div className="flex flex-col gap-3">
      <div className="flex w-56 flex-col gap-1.5">
        <Label htmlFor="demo-brand-color">Brand color</Label>
        <ColorPicker
          defaultValue="#4cbba5"
          onValueChange={setValue}
        >
          <ColorPickerTrigger id="demo-brand-color" />
          <ColorPickerContent />
        </ColorPicker>
      </div>
      <p className="text-meta-sm text-muted-foreground">
        Selected value: {value}
      </p>
    </div>
  )
}
