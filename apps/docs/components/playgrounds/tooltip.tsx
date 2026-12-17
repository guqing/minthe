"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@minthe/ui/tooltip"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const sideOptions = [
  { label: "top", value: "top" },
  { label: "right", value: "right" },
  { label: "bottom", value: "bottom" },
  { label: "left", value: "left" },
]

export function TooltipPlayground() {
  const [side, setSide] = useState<"top" | "right" | "bottom" | "left">("top")

  const code = [
    "<TooltipProvider>",
    "  <Tooltip>",
    '    <TooltipTrigger render={<Button variant="secondary" size="base" />}>',
    "      Hover me",
    "    </TooltipTrigger>",
    `    <TooltipContent side="${side}">`,
    "      Tooltips use the inverse surface.",
    "    </TooltipContent>",
    "  </Tooltip>",
    "</TooltipProvider>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <TooltipProvider delay={0}>
          <Tooltip>
            <TooltipTrigger
              render={<Button variant="secondary" size="base" />}
            >
              Hover me
            </TooltipTrigger>
            <TooltipContent side={side}>
              Tooltips use the inverse surface.
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      }
      controls={[
        {
          type: "select",
          label: "side",
          value: side,
          options: sideOptions,
          onChange: (value) =>
            setSide(value as "top" | "right" | "bottom" | "left"),
        },
      ]}
    />
  )
}
