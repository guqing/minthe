"use client"

import { useState } from "react"
import { Badge, type BadgeColor, type BadgeSize, type BadgeType } from "@minthe-ui/ui/badge"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const colorOptions = [
  { label: "gray", value: "gray" },
  { label: "violet", value: "violet" },
  { label: "info", value: "info" },
  { label: "success", value: "success" },
  { label: "warning", value: "warning" },
  { label: "destructive", value: "destructive" },
]

export function BadgePlayground() {
  const [color, setColor] = useState<BadgeColor>("success")
  const [type, setType] = useState<BadgeType>("color")
  const [size, setSize] = useState<BadgeSize>("base")
  const [icon, setIcon] = useState<"auto" | "none">("auto")

  const code = [
    `import { Badge } from "@minthe-ui/ui/badge";`,
    "",
    `<Badge color="${color}"${icon === "none" ? " icon={null}" : ""} size="${size}" type="${type}">`,
    "  Passed",
    "</Badge>",
  ].join("\n")

  return (
    <PlaygroundPanel
      ariaLabel="Badge playground preview"
      language="tsx"
      code={code}
      preview={
        <Badge
          color={color}
          icon={icon === "none" ? null : undefined}
          size={size}
          type={type}
        >
          Passed
        </Badge>
      }
      controls={[
        {
          type: "select",
          label: "color",
          value: color,
          options: colorOptions,
          onChange: (value) => setColor(value as BadgeColor),
        },
        {
          type: "segmented",
          label: "type",
          value: type,
          options: [
            { label: "default", value: "default" },
            { label: "color", value: "color" },
          ],
          onChange: (value) => setType(value as BadgeType),
        },
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "base", value: "base" },
            { label: "inline", value: "inline" },
          ],
          onChange: (value) => setSize(value as BadgeSize),
        },
        {
          type: "segmented",
          label: "icon",
          value: icon,
          options: [
            { label: "auto", value: "auto" },
            { label: "none", value: "none" },
          ],
          onChange: (value) => setIcon(value as "auto" | "none"),
        },
      ]}
    />
  )
}
