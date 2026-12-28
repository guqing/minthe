"use client"

import { useState } from "react"
import {
  SegmentedControl,
  SegmentedControlItem,
  type SegmentedControlSize,
  type SegmentedControlSurface,
} from "@minthe-ui/ui/segmented-control"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

type IconProps = { children: React.ReactNode; className?: string }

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
)

const Grid = () => (
  <Icon>
    <rect height="4" rx="1" width="4" x="2.75" y="2.75" />
    <rect height="4" rx="1" width="4" x="9.25" y="2.75" />
    <rect height="4" rx="1" width="4" x="2.75" y="9.25" />
    <rect height="4" rx="1" width="4" x="9.25" y="9.25" />
  </Icon>
)

const ListIcon = () => (
  <Icon>
    <path d="M6 4h7.25M6 8h7.25M6 12h7.25" />
    <circle cx="3" cy="4" fill="currentColor" r="1" stroke="none" />
    <circle cx="3" cy="8" fill="currentColor" r="1" stroke="none" />
    <circle cx="3" cy="12" fill="currentColor" r="1" stroke="none" />
  </Icon>
)

const iconHelpers = `type IconProps = { children: React.ReactNode; className?: string };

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

const Grid = () => (
  <Icon>
    <rect height="4" rx="1" width="4" x="2.75" y="2.75" />
    <rect height="4" rx="1" width="4" x="9.25" y="2.75" />
    <rect height="4" rx="1" width="4" x="2.75" y="9.25" />
    <rect height="4" rx="1" width="4" x="9.25" y="9.25" />
  </Icon>
);`

export function SegmentedControlPlayground() {
  const [size, setSize] = useState<SegmentedControlSize>("base")
  const [surface, setSurface] = useState<SegmentedControlSurface>(1)
  const [icons, setIcons] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = [
    `import { SegmentedControl, SegmentedControlItem } from "@minthe-ui/ui/segmented-control";`,
    "",
    iconHelpers,
    "",
    `<SegmentedControl aria-label="Layout" defaultValue="list"${size === "small" ? ' size="small"' : ""}${surface === 2 ? " surface={2}" : ""}>`,
    '  <SegmentedControlItem value="list">List</SegmentedControlItem>',
    '  <SegmentedControlItem value="grid">Grid</SegmentedControlItem>',
    "</SegmentedControl>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Segmented control playground preview"
      code={code}
      preview={
        <SegmentedControl
          aria-label="Layout"
          defaultValue="list"
          disabled={disabled}
          size={size}
          surface={surface}
        >
          <SegmentedControlItem
            value="list"
            iconLeft={icons ? <ListIcon /> : undefined}
          >
            List
          </SegmentedControlItem>
          <SegmentedControlItem
            value="grid"
            iconLeft={icons ? <Grid /> : undefined}
          >
            Grid
          </SegmentedControlItem>
        </SegmentedControl>
      }
      controls={[
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "base", value: "base" },
            { label: "small", value: "small" },
          ],
          onChange: (value) => setSize(value as SegmentedControlSize),
        },
        {
          type: "segmented",
          label: "surface",
          value: String(surface),
          options: [
            { label: "1", value: "1" },
            { label: "2", value: "2" },
          ],
          onChange: (value) => setSurface(Number(value) as SegmentedControlSurface),
        },
        {
          type: "switch",
          label: "icons",
          checked: icons,
          onChange: setIcons,
        },
        {
          type: "switch",
          label: "disabled",
          checked: disabled,
          onChange: setDisabled,
        },
      ]}
    />
  )
}
