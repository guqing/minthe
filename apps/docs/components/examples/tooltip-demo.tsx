"use client"

import { Copy } from "lucide-react"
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

export function TooltipIconDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="small"
              shape="square"
              aria-label="Copy"
            />
          }
        >
          <Copy />
        </TooltipTrigger>
        <TooltipContent>Copy</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
