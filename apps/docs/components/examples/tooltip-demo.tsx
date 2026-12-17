"use client"

import { Button } from "@minthe/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@minthe/ui/tooltip"

export function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="base" />}>
          Hover me
        </TooltipTrigger>
        <TooltipContent>Tooltips use the inverse surface.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
