"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import { Kbd } from "@minthe/ui/kbd"
import {
  Tooltip,
  TooltipDescription,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipTitle,
  TooltipTrigger,
} from "@minthe/ui/tooltip"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const sideOptions = [
  { label: "top", value: "top" },
  { label: "bottom", value: "bottom" },
  { label: "left", value: "left" },
  { label: "right", value: "right" },
  { label: "inline-start", value: "inline-start" },
  { label: "inline-end", value: "inline-end" },
]

function Pencil() {
  return (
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
      <path d="M2.75 13.25l.6-2.9 7.4-7.4a1.4 1.4 0 0 1 2 0l.9.9a1.4 1.4 0 0 1 0 2l-7.4 7.4Z" />
      <path d="M9.5 4.25l2.25 2.25" />
    </svg>
  )
}

function buildCode(side: string) {
  const sideAttr = side !== "top" ? ` side="${side}"` : ""
  return `import { Button } from "@minthe/ui/button";
import {
  Tooltip,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipTitle,
  TooltipTrigger,
} from "@minthe/ui/tooltip";

type IconProps = { children: React.ReactNode; className?: string };

const Icon = ({ children, className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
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
);

const Pencil = () => (
  <Icon>
    <path d="M2.75 13.25l.6-2.9 7.4-7.4a1.4 1.4 0 0 1 2 0l.9.9a1.4 1.4 0 0 1 0 2l-7.4 7.4Z" />
    <path d="M9.5 4.25l2.25 2.25" />
  </Icon>
);

<Tooltip>
  <TooltipTrigger
    render={
      <Button
        aria-label="Edit page"
        shape="square"
        size="base"
        variant="secondary"
      >
        <Pencil />
      </Button>
    }
  />
  <TooltipPortal>
    <TooltipPositioner${sideAttr}>
      <TooltipPopup>
        <TooltipTitle>Edit page</TooltipTitle>
      </TooltipPopup>
    </TooltipPositioner>
  </TooltipPortal>
</Tooltip>`
}

export function TooltipPlayground() {
  const [side, setSide] = useState("top")
  const [description, setDescription] = useState(false)
  const [shortcut, setShortcut] = useState(false)

  return (
    <PlaygroundPanel
      ariaLabel="Tooltip playground preview"
      language="tsx"
      code={buildCode(side)}
      preview={
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                aria-keyshortcuts={shortcut ? "Meta+E" : undefined}
                aria-label="Edit page"
                shape="square"
                size="base"
                variant="secondary"
              >
                <Pencil />
              </Button>
            }
          />
          <TooltipPortal>
            <TooltipPositioner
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
              <TooltipPopup>
                <TooltipTitle
                  shortcut={shortcut ? <Kbd meta>E</Kbd> : undefined}
                >
                  Edit page
                </TooltipTitle>
                {description ? (
                  <TooltipDescription>
                    Opens this page in the editor.
                  </TooltipDescription>
                ) : null}
              </TooltipPopup>
            </TooltipPositioner>
          </TooltipPortal>
        </Tooltip>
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
          type: "switch",
          label: "description",
          checked: description,
          onChange: setDescription,
        },
        {
          type: "switch",
          label: "shortcut",
          checked: shortcut,
          onChange: setShortcut,
        },
      ]}
    />
  )
}
