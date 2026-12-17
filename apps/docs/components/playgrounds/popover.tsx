"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTitle,
  PopoverTrigger,
} from "@minthe/ui/popover"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const sideOptions = [
  { label: "top", value: "top" },
  { label: "bottom", value: "bottom" },
  { label: "left", value: "left" },
  { label: "right", value: "right" },
  { label: "inline-start", value: "inline-start" },
  { label: "inline-end", value: "inline-end" },
]

const alignOptions = [
  { label: "start", value: "start" },
  { label: "center", value: "center" },
  { label: "end", value: "end" },
]

function buildCode(side: string, align: string) {
  const attrs = [
    side !== "bottom" ? ` side="${side}"` : "",
    align !== "center" ? ` align="${align}"` : "",
  ].join("")
  return `import { Button } from "@minthe/ui/button";
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTitle,
  PopoverTrigger,
} from "@minthe/ui/popover";

<Popover>
  <PopoverTrigger
    render={
      <Button size="base" variant="secondary">
        Notifications
      </Button>
    }
  />
  <PopoverPortal>
    <PopoverPositioner${attrs}>
      <PopoverPopup className="w-64">
        <PopoverHeader>
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>You are all caught up.</PopoverDescription>
        </PopoverHeader>
      </PopoverPopup>
    </PopoverPositioner>
  </PopoverPortal>
</Popover>`
}

export function PopoverPlayground() {
  const [side, setSide] = useState("bottom")
  const [align, setAlign] = useState("center")

  return (
    <PlaygroundPanel
      ariaLabel="Popover playground preview"
      language="tsx"
      code={buildCode(side, align)}
      preview={
        <Popover>
          <PopoverTrigger
            render={
              <Button size="base" variant="secondary">
                Notifications
              </Button>
            }
          />
          <PopoverPortal>
            <PopoverPositioner
              align={align as "start" | "center" | "end"}
              side={
                side as
                  | "top"
                  | "bottom"
                  | "left"
                  | "right"
                  | "inline-start"
                  | "inline-end"
              }
            >
              <PopoverPopup className="w-64">
                <PopoverHeader>
                  <PopoverTitle>Notifications</PopoverTitle>
                  <PopoverDescription>You are all caught up.</PopoverDescription>
                </PopoverHeader>
              </PopoverPopup>
            </PopoverPositioner>
          </PopoverPortal>
        </Popover>
      }
      controls={[
        {
          type: "select",
          label: "side",
          value: side,
          options: sideOptions,
          onChange: setSide,
        },
        {
          type: "select",
          label: "align",
          value: align,
          options: alignOptions,
          onChange: setAlign,
        },
      ]}
    />
  )
}
