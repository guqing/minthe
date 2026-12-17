"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@minthe/ui/tooltip"

export function TooltipDefaultDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-3">
      <TooltipProvider>
        <Tooltip onOpenChange={(next) => setOpen(next)}>
          <TooltipTrigger render={<Button variant="secondary" size="base" />}>
            Hover or focus me
          </TooltipTrigger>
          <TooltipContent>Tooltips use the inverse surface.</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <p className="text-meta-sm text-muted-foreground">
        Tooltip: {open ? "shown" : "hidden"}
      </p>
    </div>
  )
}
