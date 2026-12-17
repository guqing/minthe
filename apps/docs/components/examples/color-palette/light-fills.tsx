"use client"

import { ColorPalette, ColorPaletteItem, ColorPaletteItems, ColorPaletteName, ColorPaletteValue } from "@minthe/ui/color-palette"

const COLORS = [
  { name: "green", value: "#22C55E" },
  { name: "orange", value: "#F97316" },
  { name: "yellow", value: "#FACC15" },
  { name: "white", value: "#FFFFFF" },
]

export function ColorPaletteLightFillsDemo() {
  return (
    <ColorPalette className="w-full" variant="compact">
      <ColorPaletteItems>
        {COLORS.map((color) => (
          <ColorPaletteItem color={color.value} key={color.name}>
            <ColorPaletteName>{color.name}</ColorPaletteName>
            <ColorPaletteValue>{color.value}</ColorPaletteValue>
          </ColorPaletteItem>
        ))}
      </ColorPaletteItems>
    </ColorPalette>
  )
}
