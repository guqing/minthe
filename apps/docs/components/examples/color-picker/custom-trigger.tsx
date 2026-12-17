"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerTrigger,
} from "@minthe/ui/color-picker"

export function ColorPickerCustomTriggerDemo() {
  const [value, setValue] = React.useState("#336699")

  return (
    <div className="flex flex-col items-start gap-3">
      <ColorPicker
        defaultValue="#336699"
        onValueChange={setValue}
      >
        <ColorPickerTrigger
          render={<Button variant="secondary" size="base" />}
        >
          Pick brand color
        </ColorPickerTrigger>
        <ColorPickerContent />
      </ColorPicker>
      <p className="text-meta-sm text-muted-foreground">
        Selected value: {value}
      </p>
    </div>
  )
}
