"use client"

import { ColorPicker } from "@minthe-ui/ui/color-picker";

const LabeledExample = () => (
  <ColorPicker.Root className="w-60" defaultValue="rgb(37 99 235)" name="brand">
    <ColorPicker.Header>
      <ColorPicker.Label>Brand color</ColorPicker.Label>
    </ColorPicker.Header>
    <ColorPicker.Group size="base">
      <ColorPicker.Control placeholder="2563EB" />
      <ColorPicker.Swatch />
    </ColorPicker.Group>
    <ColorPicker.Description>
      Hex, rgb(), hsl(), or a name
    </ColorPicker.Description>
    <ColorPicker.Portal>
      <ColorPicker.Positioner>
        <ColorPicker.Popup />
      </ColorPicker.Positioner>
    </ColorPicker.Portal>
  </ColorPicker.Root>
);

export default LabeledExample;
