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

const SEMANTIC_COLORS: ColorPaletteItem[] = [
  {
    name: "Foreground",
    value: "var(--foreground)",
    description: "Primary text and icons",
  },
  {
    name: "Muted foreground",
    value: "var(--muted-foreground)",
    description: "Secondary text",
  },
  {
    name: "Destructive",
    value: "var(--destructive)",
    description: "Errors and destructive actions",
  },
  {
    name: "Success",
    value: "var(--success)",
    description: "Completed and positive states",
  },
]

export function ColorPaletteGridDemo() {
  return (
    <div className="w-full max-w-2xl">
      <ColorPalette colors={SURFACE_COLORS} title="Surface tokens" />
    </div>
  )
}

export function ColorPaletteRowsDemo() {
  return (
    <div className="w-full max-w-2xl">
      <ColorPalette
        colors={SEMANTIC_COLORS}
        layout="rows"
        title="Semantic text colors"
        description="Each row shows the name, CSS value and intended usage."
      />
    </div>
  )
}
