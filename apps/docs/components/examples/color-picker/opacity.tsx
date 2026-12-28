"use client"

import { ColorPicker } from "@minthe-ui/ui/color-picker";
import { ColorPickerOpacity } from "@minthe-ui/ui/color-picker/opacity";

const OpacityExample = () => (
  <ColorPicker.Root className="w-64" defaultValue="#0D9373CC" name="background">
    <ColorPicker.Header>
      <ColorPicker.Label>Header background</ColorPicker.Label>
    </ColorPicker.Header>
    <ColorPicker.Group size="base">
      <ColorPicker.Control placeholder="0D9373" />
      <ColorPickerOpacity />
      <ColorPicker.Swatch />
    </ColorPicker.Group>
    <ColorPicker.Portal>
      <ColorPicker.Positioner>
        <ColorPicker.Popup>
          <ColorPicker.Toolbar>
            <ColorPicker.Eyedropper />
            <ColorPicker.Close />
          </ColorPicker.Toolbar>
          <ColorPicker.Area />
          <ColorPicker.AlphaSlider />
          <ColorPicker.HueSlider />
        </ColorPicker.Popup>
      </ColorPicker.Positioner>
    </ColorPicker.Portal>
  </ColorPicker.Root>
);

export default OpacityExample;
