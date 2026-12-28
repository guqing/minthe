"use client"

import { useState } from "react"
import { Button, type ButtonShape, type ButtonSize, type ButtonVariant } from "@minthe-ui/ui/button"
import { ButtonGroup } from "@minthe-ui/ui/button-group"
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

const ArrowLeft = () => (
  <Icon className="rtl:rotate-180">
    <path d="M13.25 8H2.75M7 3.75 2.75 8 7 12.25" />
  </Icon>
)

const ArrowRight = () => (
  <Icon className="rtl:rotate-180">
    <path d="M2.75 8h10.5M9 3.75 13.25 8 9 12.25" />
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

const arrowHelpers = `type IconProps = { children: React.ReactNode; className?: string };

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

const ArrowLeft = () => (
  <Icon className="rtl:rotate-180">
    <path d="M13.25 8H2.75M7 3.75 2.75 8 7 12.25" />
  </Icon>
);

const ArrowRight = () => (
  <Icon className="rtl:rotate-180">
    <path d="M2.75 8h10.5M9 3.75 13.25 8 9 12.25" />
  </Icon>
);`

export function ButtonGroupPlayground() {
  const [variant, setVariant] = useState<ButtonVariant>("secondary")
  const [size, setSize] = useState<ButtonSize>("base")
  const [shape, setShape] = useState<ButtonShape>("default")
  const square = shape === "square"

  const code = [
    `import { Button } from "@minthe-ui/ui/button";`,
    `import { ButtonGroup } from "@minthe-ui/ui/button-group";`,
    "",
    ...(square
      ? [
          arrowHelpers,
          "",
          "<ButtonGroup>",
          "  <Button",
          '    aria-label="Previous page"',
          "    iconLeft={<ArrowLeft />}",
          '    shape="square"',
          `    size="${size}"`,
          `    variant="${variant}"`,
          "  />",
          "  <Button",
          '    aria-label="Next page"',
          "    iconLeft={<ArrowRight />}",
          '    shape="square"',
          `    size="${size}"`,
          `    variant="${variant}"`,
          "  />",
          "</ButtonGroup>",
        ]
      : [
          "<ButtonGroup>",
          `  <Button size="${size}" variant="${variant}">`,
          "    Previous",
          "  </Button>",
          `  <Button size="${size}" variant="${variant}">`,
          "    Next",
          "  </Button>",
          "</ButtonGroup>",
        ]),
  ].join("\n")

  return (
    <PlaygroundPanel
      ariaLabel="Button group playground preview"
      language="tsx"
      code={code}
      preview={
        <ButtonGroup>
          {square ? (
            <>
              <Button
                aria-label="Previous page"
                iconLeft={<ArrowLeft />}
                shape="square"
                size={size}
                variant={variant}
              />
              <Button
                aria-label="Next page"
                iconLeft={<ArrowRight />}
                shape="square"
                size={size}
                variant={variant}
              />
            </>
          ) : (
            <>
              <Button size={size} variant={variant}>
                Previous
              </Button>
              <Button size={size} variant={variant}>
                Next
              </Button>
            </>
          )}
        </ButtonGroup>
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
      ]}
    />
  )
}
