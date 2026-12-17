"use client"

import * as React from "react"
import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerTrigger,
} from "@minthe/ui/color-picker"

export function ColorPickerDefaultContentDemo() {
  const [value, setValue] = React.useState("#4cbba5")

  return (
    <div className="flex flex-col gap-3">
      <div className="w-56">
        <ColorPicker value={value} onValueChange={setValue}>
          <ColorPickerTrigger />
          <ColorPickerContent />
        </ColorPicker>
      </div>
      <p className="text-meta-sm text-muted-foreground">
        Selected value: {value}
      </p>
    </div>
  )
}
