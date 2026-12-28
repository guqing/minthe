"use client"

import { ColorPalette } from "@minthe-ui/ui/color-palette";

const COLORS = [
  { name: "green", value: "#22C55E" },
  { name: "orange", value: "#F97316" },
  { name: "yellow", value: "#FACC15" },
  { name: "white", value: "#FFFFFF" },
];

const LightFillsExample = () => (
  <ColorPalette.Root className="w-full" variant="compact">
    <ColorPalette.Items>
      {COLORS.map((color) => (
        <ColorPalette.Item color={color.value} key={color.name}>
          <ColorPalette.Name>{color.name}</ColorPalette.Name>
          <ColorPalette.Value>{color.value}</ColorPalette.Value>
        </ColorPalette.Item>
      ))}
    </ColorPalette.Items>
  </ColorPalette.Root>
);

export default LightFillsExample;
