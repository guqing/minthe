"use client"

import { ColorPalette } from "@minthe/ui/color-palette"

export function ColorPaletteCustomColorDemo() {
  return (
    <div className="w-full max-w-xl">
      <ColorPalette
        title="Named palette"
        colors={[
          { name: "Brand", value: "brand-500", color: "var(--brand)" },
          { name: "Success", value: "success-500", color: "var(--success)" },
          {
            name: "Warning",
            value: "warning-500",
            color: "var(--warning)",
          },
        ]}
      />
    </div>
  )
}
