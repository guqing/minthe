"use client"

import { ColorPalette } from "@minthe/ui/color-palette"

export function ColorPaletteSemanticTokenTableDemo() {
  return (
    <div className="w-full max-w-2xl">
      <ColorPalette
        title="Token usage notes"
        description="Grid layout with a short usage hint under each value."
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
          {
            name: "Info",
            value: "var(--info)",
            description: "Neutral announcements",
          },
        ]}
      />
    </div>
  )
}
