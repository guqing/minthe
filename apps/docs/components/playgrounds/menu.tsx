"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuTrigger,
} from "@minthe/ui/menu"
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
  Menu,
  MenuItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuTrigger,
} from "@minthe/ui/menu";

<Menu>
  <MenuTrigger
    render={
      <Button size="base" variant="secondary">
        Actions
      </Button>
    }
  />
  <MenuPortal>
    <MenuPositioner${attrs}>
      <MenuPopup>
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
        <MenuItem>Share link</MenuItem>
        <MenuSeparator />
        <MenuItem variant="destructive">Delete</MenuItem>
      </MenuPopup>
    </MenuPositioner>
  </MenuPortal>
</Menu>`
}

export function MenuPlayground() {
  const [side, setSide] = useState("bottom")
  const [align, setAlign] = useState("start")

  return (
    <PlaygroundPanel
      ariaLabel="Menu playground preview"
      language="tsx"
      code={buildCode(side, align)}
      preview={
        <Menu>
          <MenuTrigger
            render={
              <Button size="base" variant="secondary">
                Actions
              </Button>
            }
          />
          <MenuPortal>
            <MenuPositioner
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
              <MenuPopup>
                <MenuItem>Rename</MenuItem>
                <MenuItem>Duplicate</MenuItem>
                <MenuItem>Share link</MenuItem>
                <MenuSeparator />
                <MenuItem variant="destructive">Delete</MenuItem>
              </MenuPopup>
            </MenuPositioner>
          </MenuPortal>
        </Menu>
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
