"use client"

import { ColorPalette } from "@minthe/ui/color-palette"

export function ColorPaletteDefaultDemo() {
  return (
    <div className="w-full max-w-xl">
      <ColorPalette
        title="Brand tokens"
        colors={[
          { name: "Brand", value: "var(--brand)" },
          { name: "Background", value: "var(--background)" },
        ]}
      />
    </div>
  )
}
