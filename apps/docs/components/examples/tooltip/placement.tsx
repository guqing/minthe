"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@minthe/ui/tooltip"

const placements = [
  { side: "top", label: "Top" },
  { side: "right", label: "Right" },
  { side: "bottom", label: "Bottom" },
  { side: "left", label: "Left" },
] as const

export function TooltipPlacementDemo() {
  const [shown, setShown] = React.useState("None")

  return (
    <div className="flex flex-col gap-3">
      <TooltipProvider>
        <div className="flex flex-wrap items-center gap-2">
          {placements.map((placement) => (
            <Tooltip
              key={placement.side}
              onOpenChange={(open) => {
                if (open) setShown(placement.side)
              }}
            >
              <TooltipTrigger
                render={<Button variant="secondary" size="base" />}
              >
                {placement.label}
              </TooltipTrigger>
              <TooltipContent side={placement.side} align="center">
                Opens on the {placement.side}.
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
      <p className="text-meta-sm text-muted-foreground">
        Last shown side: {shown}
      </p>
    </div>
  )
}
