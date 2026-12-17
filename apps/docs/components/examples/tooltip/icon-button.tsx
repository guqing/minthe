"use client"

import * as React from "react"
import { Copy } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@minthe/ui/tooltip"

export function TooltipIconButtonDemo() {
  const [status, setStatus] = React.useState("Idle")

  return (
    <div className="flex items-center gap-3">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="small"
                shape="square"
                aria-label="Copy link"
                onClick={() => setStatus("Link copied")}
              />
            }
          >
            <Copy />
          </TooltipTrigger>
          <TooltipContent>Copy link</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <span className="text-meta-sm text-muted-foreground">{status}</span>
    </div>
  )
}
