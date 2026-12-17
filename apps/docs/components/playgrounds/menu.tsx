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

type IconProps = { children: React.ReactNode }

const Icon = ({ children }: IconProps) => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 16 16"
    width="16"
  >
    {children}
  </svg>
)

const Pencil = () => (
  <Icon>
    <path d="M2.75 13.25l.6-2.9 7.4-7.4a1.4 1.4 0 0 1 2 0l.9.9a1.4 1.4 0 0 1 0 2l-7.4 7.4Z" />
    <path d="M9.5 4.25l2.25 2.25" />
  </Icon>
)

const Copy = () => (
  <Icon>
    <rect height="7.5" rx="2" width="7.5" x="6" y="6" />
    <path d="M10 6V4.5a2 2 0 0 0-2-2H4.5a2 2 0 0 0-2 2V8a2 2 0 0 0 2 2H6" />
  </Icon>
)

const ShareLink = () => (
  <Icon>
    <path d="M6.75 9.25a2.75 2.75 0 0 0 3.9 0l2-2a2.75 2.75 0 0 0-3.9-3.9l-.75.75" />
    <path d="M9.25 6.75a2.75 2.75 0 0 0-3.9 0l-2 2a2.75 2.75 0 0 0 3.9 3.9l.75-.75" />
  </Icon>
)

const Trash = () => (
  <Icon>
    <path d="M2.75 4.5h10.5M6.25 4.5V3h3.5v1.5M12 4.5l-.6 8.75H4.6L4 4.5" />
  </Icon>
)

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
  const [icons, setIcons] = useState(false)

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
                <MenuItem>
                  {icons ? <Pencil /> : null}
                  Rename
                </MenuItem>
                <MenuItem>
                  {icons ? <Copy /> : null}
                  Duplicate
                </MenuItem>
                <MenuItem>
                  {icons ? <ShareLink /> : null}
                  Share link
                </MenuItem>
                <MenuSeparator />
                <MenuItem variant="destructive">
                  {icons ? <Trash /> : null}
                  Delete
                </MenuItem>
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
        {
          type: "switch",
          label: "icons",
          checked: icons,
          onChange: setIcons,
        },
      ]}
    />
  )
}
