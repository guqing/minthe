"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@minthe/ui/tooltip"

export function TooltipKeyboardDemo() {
  const [focused, setFocused] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-3">
      <TooltipProvider delay={300}>
        <Tooltip onOpenChange={(next) => setOpen(next)}>
          <TooltipTrigger
            render={
              <Button
                variant="secondary"
                size="base"
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
            }
          >
            Tab to this button
          </TooltipTrigger>
          <TooltipContent side="bottom">
            Press Escape to hide this hint.
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <p className="text-meta-sm text-muted-foreground">
        Focused: {focused ? "yes" : "no"} · Tooltip:{" "}
        {open ? "shown" : "hidden"}
      </p>
    </div>
  )
}
