"use client"

import { useState } from "react"
import { Button } from "@minthe-ui/ui/button"
import {
  Toaster,
  toast,
  type ToastPosition,
  type ToastVariant,
} from "@minthe-ui/ui/toast"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const variantOptions = [
  { label: "default", value: "default" },
  { label: "success", value: "success" },
  { label: "info", value: "info" },
  { label: "warning", value: "warning" },
  { label: "destructive", value: "destructive" },
]

const positionOptions = [
  { label: "top-left", value: "top-left" },
  { label: "top-center", value: "top-center" },
  { label: "top-right", value: "top-right" },
  { label: "bottom-left", value: "bottom-left" },
  { label: "bottom-center", value: "bottom-center" },
  { label: "bottom-right", value: "bottom-right" },
]

function buildCode(variant: ToastVariant, position: ToastPosition) {
  const options: string[] = []
  if (variant !== "default") options.push(`variant: "${variant}"`)
  if (position !== "bottom-right") options.push(`position: "${position}"`)
  const call =
    options.length > 0
      ? `toast("Link copied.", { ${options.join(", ")} });`
      : `toast("Link copied.");`
  return `import { Button } from "@minthe-ui/ui/button";
import { toast } from "@minthe-ui/ui/toast";

<Button
  onClick={() => {
    ${call}
  }}
  size="base"
  variant="secondary"
>
  Show toast
</Button>`
}

export function ToastPlayground() {
  const [variant, setVariant] = useState<ToastVariant>("default")
  const [position, setPosition] = useState<ToastPosition>("bottom-right")

  return (
    <PlaygroundPanel
      ariaLabel="Toast playground preview"
      language="tsx"
      code={buildCode(variant, position)}
      preview={
        <>
          <Toaster position={position} />
          <Button
            onClick={() => {
              const options: {
                variant?: ToastVariant
                position?: ToastPosition
              } = {}
              if (variant !== "default") options.variant = variant
              if (position !== "bottom-right") options.position = position
              toast("Link copied.", options)
            }}
            size="base"
            variant="secondary"
          >
            Show toast
          </Button>
        </>
      }
      controls={[
        {
          type: "select",
          label: "variant",
          value: variant,
          options: variantOptions,
          onChange: (value) => setVariant(value as ToastVariant),
        },
        {
          type: "select",
          label: "position",
          value: position,
          options: positionOptions,
          onChange: (value) => setPosition(value as ToastPosition),
        },
      ]}
    />
  )
}
