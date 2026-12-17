"use client"

import { ColorPalette, type ColorPaletteItem } from "@minthe/ui/color-palette"

const SURFACE_COLORS: ColorPaletteItem[] = [
  { name: "Background", value: "var(--background)" },
  { name: "Card", value: "var(--card)" },
  { name: "Muted", value: "var(--muted)" },
  { name: "Surface sunken", value: "var(--surface-sunken)" },
  { name: "Brand", value: "var(--brand)" },
  { name: "Primary", value: "var(--primary)" },
]

export function ColorPaletteGridDemo() {
  return (
    <div className="w-full max-w-2xl">
      <ColorPalette colors={SURFACE_COLORS} title="Surface tokens" />
    </div>
  )
}
