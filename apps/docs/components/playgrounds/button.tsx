"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button, type ButtonSize, type ButtonVariant } from "@minthe/ui/button"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const variantOptions = [
  { label: "primary", value: "primary" },
  { label: "brand", value: "brand" },
  { label: "secondary", value: "secondary" },
  { label: "tertiary", value: "tertiary" },
  { label: "ghost", value: "ghost" },
  { label: "destructive", value: "destructive" },
]

export function ButtonPlayground() {
  const [variant, setVariant] = useState<ButtonVariant>("primary")
  const [size, setSize] = useState<ButtonSize>("base")
  const [shape, setShape] = useState<"default" | "square">("default")
  const [icon, setIcon] = useState(false)
  const [loading, setLoading] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const square = shape === "square"
  const code = [
    "<Button",
    `  variant="${variant}"`,
    `  size="${size}"`,
    square ? '  shape="square"' : null,
    loading ? "  loading" : null,
    disabled ? "  disabled" : null,
    ">",
    square
      ? "  <Plus />"
      : icon
        ? "  <Plus />\n  Publish"
        : "  Publish",
    "</Button>",
  ]
    .filter((line): line is string => line !== null)
    .join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Button
          variant={variant}
          size={size}
          shape={shape}
          loading={loading}
          disabled={disabled}
          aria-label={square ? "Add" : undefined}
        >
          {square ? <Plus /> : null}
          {!square && icon ? <Plus /> : null}
          {square ? null : "Publish"}
        </Button>
      }
      controls={[
        {
          type: "select",
          label: "variant",
          value: variant,
          options: variantOptions,
          onChange: (value) => setVariant(value as ButtonVariant),
        },
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "base", value: "base" },
            { label: "small", value: "small" },
          ],
          onChange: (value) => setSize(value as ButtonSize),
        },
        {
          type: "segmented",
          label: "shape",
          value: shape,
          options: [
            { label: "default", value: "default" },
            { label: "square", value: "square" },
          ],
          onChange: (value) => setShape(value as "default" | "square"),
        },
        {
          type: "switch",
          label: "icon",
          checked: icon,
          onChange: setIcon,
        },
        {
          type: "switch",
          label: "loading",
          checked: loading,
          onChange: setLoading,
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
