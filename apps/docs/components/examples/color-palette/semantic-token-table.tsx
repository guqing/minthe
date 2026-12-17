"use client"

import { ColorPalette } from "@minthe/ui/color-palette"

export function ColorPaletteSemanticTokenTableDemo() {
  return (
    <ColorPalette
      layout="rows"
      title="Alert tokens"
      description="Semantic tokens used by Alert variants."
      colors={[
        {
          name: "Success",
          value: "var(--success)",
          description: "Completed states",
        },
        {
          name: "Warning",
          value: "var(--warning)",
          description: "Needs attention",
        },
        {
          name: "Destructive",
          value: "var(--destructive)",
          description: "Errors and blocking issues",
        },
      ]}
    />
  )
}
