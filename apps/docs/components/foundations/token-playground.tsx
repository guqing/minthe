"use client"

import { useState } from "react"
import { cn } from "@minthe-ui/ui/cn"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const surfaceOptions = [
  { label: "background", value: "background", className: "bg-background" },
  { label: "card", value: "card", className: "bg-card" },
  { label: "surface-raised", value: "surface-raised", className: "bg-surface-raised" },
  { label: "surface-overlay", value: "surface-overlay", className: "bg-surface-overlay" },
  { label: "muted", value: "muted", className: "bg-muted" },
  { label: "surface-sunken", value: "surface-sunken", className: "bg-surface-sunken" },
]

const textOptions = [
  { label: "foreground", value: "foreground", className: "text-foreground" },
  {
    label: "muted-foreground",
    value: "muted-foreground",
    className: "text-muted-foreground",
  },
  { label: "weak", value: "weak", className: "text-weak" },
  { label: "icon", value: "icon", className: "text-icon" },
]

const strokeOptions = [
  { label: "border", value: "border", className: "border-border" },
  {
    label: "stroke-strong",
    value: "stroke-strong",
    className: "border-stroke-strong",
  },
  { label: "brand", value: "brand", className: "border-brand" },
]

export function TokenPlayground() {
  const [surface, setSurface] = useState("card")
  const [text, setText] = useState("foreground")
  const [stroke, setStroke] = useState("border")
  const [showBorder, setShowBorder] = useState(true)

  const surfaceOption =
    surfaceOptions.find((option) => option.value === surface) ??
    surfaceOptions[0]
  const textOption =
    textOptions.find((option) => option.value === text) ?? textOptions[0]
  const strokeOption =
    strokeOptions.find((option) => option.value === stroke) ??
    strokeOptions[0]

  const outerClassName = cn(
    "flex w-full max-w-sm flex-col gap-2 rounded-lg border p-4 shadow-weak",
    surfaceOption.className,
    textOption.className,
    showBorder ? strokeOption.className : "border-transparent"
  )

  const code = `<div className="${outerClassName}">
  <span className="text-label">Token preview</span>
  <p className="text-body opacity-80">
    Surface, text and stroke tokens update live.
  </p>
  <div className="mt-1 flex items-center gap-2">
    <span className="inline-flex h-8 items-center rounded-md bg-primary px-2.5 text-label text-primary-foreground">
      Primary
    </span>
    <span className="text-meta-sm opacity-80">Minthe tokens</span>
  </div>
</div>`

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <div className={outerClassName}>
          <span className="text-label">Token preview</span>
          <p className="text-body opacity-80">
            Surface, text and stroke tokens update live.
          </p>
          <div className="mt-1 flex items-center gap-2">
            <span className="inline-flex h-8 items-center rounded-md bg-primary px-2.5 text-label text-primary-foreground">
              Primary
            </span>
            <span className="text-meta-sm opacity-80">Minthe tokens</span>
          </div>
        </div>
      }
      controls={[
        {
          type: "select",
          label: "surface",
          value: surface,
          options: surfaceOptions.map(({ label, value }) => ({ label, value })),
          onChange: setSurface,
        },
        {
          type: "select",
          label: "text",
          value: text,
          options: textOptions.map(({ label, value }) => ({ label, value })),
          onChange: setText,
        },
        {
          type: "select",
          label: "stroke",
          value: stroke,
          options: strokeOptions.map(({ label, value }) => ({ label, value })),
          onChange: setStroke,
        },
        {
          type: "switch",
          label: "border",
          checked: showBorder,
          onChange: setShowBorder,
        },
      ]}
    />
  )
}
