"use client"

import { useState } from "react"
import { Button, type ButtonShape, type ButtonSize, type ButtonVariant } from "@minthe/ui/button"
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

const Plus = () => (
  <Icon>
    <path d="M8 4.5V8M8 8V11.5M8 8H4.5M8 8H11.5" />
  </Icon>
)

const variantOptions = [
  { label: "primary", value: "primary" },
  { label: "secondary", value: "secondary" },
  { label: "tertiary", value: "tertiary" },
  { label: "ghost", value: "ghost" },
  { label: "brand", value: "brand" },
  { label: "destructive", value: "destructive" },
]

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

const Plus = () => (
  <Icon>
    <path d="M8 4.5V8M8 8V11.5M8 8H4.5M8 8H11.5" />
  </Icon>
);`

export function ButtonPlayground() {
  const [variant, setVariant] = useState<ButtonVariant>("primary")
  const [size, setSize] = useState<ButtonSize>("base")
  const [shape, setShape] = useState<ButtonShape>("default")
  const [iconLeft, setIconLeft] = useState(false)
  const [loading, setLoading] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const square = shape === "square"
  const code = square
    ? [
        `import { Button } from "@minthe/ui/button";`,
        "",
        iconHelpers,
        "",
        `<Button aria-label="New page" iconLeft={<Plus />}${loading ? " loading" : " loading={false}"} shape="square" size="${size}"${disabled ? " disabled" : ""} variant="${variant}" />`,
      ].join("\n")
    : [
        `import { Button } from "@minthe/ui/button";`,
        ...(iconLeft ? ["", iconHelpers] : []),
        "",
        `<Button${disabled ? " disabled" : ""}${iconLeft ? " iconLeft={<Plus />}" : ""}${loading ? " loading" : " loading={false}"} size="${size}" variant="${variant}">`,
        "  New page",
        "</Button>",
      ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        square ? (
          <Button
            aria-label="New page"
            disabled={disabled}
            iconLeft={<Plus />}
            loading={loading}
            shape="square"
            size={size}
            variant={variant}
          />
        ) : (
          <Button
            disabled={disabled}
            iconLeft={iconLeft ? <Plus /> : undefined}
            loading={loading}
            shape={shape}
            size={size}
            variant={variant}
          >
            New page
          </Button>
        )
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
          onChange: (value) => setShape(value as ButtonShape),
        },
        {
          type: "switch",
          label: "iconLeft",
          checked: iconLeft,
          onChange: setIconLeft,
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
