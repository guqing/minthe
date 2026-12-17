"use client"

import { ColorPicker, ColorPickerAlphaSlider, ColorPickerArea, ColorPickerClose, ColorPickerControl, ColorPickerEyedropper, ColorPickerGroup, ColorPickerHeader, ColorPickerHueSlider, ColorPickerLabel, ColorPickerOpacity, ColorPickerPortal, ColorPickerPositioner, ColorPickerPopup, ColorPickerSwatch, ColorPickerToolbar } from "@minthe/ui/color-picker"

export function ColorPickerOpacityDemo() {
  return (
    <ColorPicker className="w-64" defaultValue="#0D9373CC" name="background">
      <ColorPickerHeader>
        <ColorPickerLabel>Header background</ColorPickerLabel>
      </ColorPickerHeader>
      <ColorPickerGroup size="base">
        <ColorPickerControl placeholder="0D9373" />
        <ColorPickerOpacity />
        <ColorPickerSwatch />
      </ColorPickerGroup>
      <ColorPickerPortal>
        <ColorPickerPositioner>
          <ColorPickerPopup>
            <ColorPickerToolbar>
              <ColorPickerEyedropper />
              <ColorPickerClose />
            </ColorPickerToolbar>
            <ColorPickerArea />
            <ColorPickerAlphaSlider />
            <ColorPickerHueSlider />
          </ColorPickerPopup>
        </ColorPickerPositioner>
      </ColorPickerPortal>
    </ColorPicker>
  )
}
