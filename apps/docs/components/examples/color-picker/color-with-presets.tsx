"use client"

import * as React from "react"
import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerPresets,
  ColorPickerTrigger,
} from "@minthe/ui/color-picker"

export function ColorPickerWithPresetsDemo() {
  const [value, setValue] = React.useState("#336699")

  return (
    <div className="flex flex-col gap-3">
      <div className="w-56">
        <ColorPicker value={value} onValueChange={setValue}>
          <ColorPickerTrigger />
          <ColorPickerContent>
            <div className="flex flex-col gap-2.5">
              <ColorPickerPresets
                colors={["#336699", "#4cbba5", "#111111", "#fcfcfc"]}
              />
            </div>
          </ColorPickerContent>
        </ColorPicker>
      </div>
      <p className="text-meta-sm text-muted-foreground">
        Selected value: {value}
      </p>
    </div>
  )
}
