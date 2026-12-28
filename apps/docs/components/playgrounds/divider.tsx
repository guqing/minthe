"use client"

import { useState } from "react"
import { Divider, type DividerOrientation, type DividerVariant } from "@minthe-ui/ui/divider"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function DividerPlayground() {
  const [variant, setVariant] = useState<DividerVariant>("solid")
  const [orientation, setOrientation] = useState<DividerOrientation>("horizontal")

  const horizontal = orientation === "horizontal"
  const code = horizontal
    ? [
        `import { Divider } from "@minthe-ui/ui/divider";`,
        "",
        '<div className="flex flex-col gap-2">',
        "  <p>Profile</p>",
        `  <Divider variant="${variant}" />`,
        "  <p>Billing</p>",
        "</div>",
      ].join("\n")
    : [
        `import { Divider } from "@minthe-ui/ui/divider";`,
        "",
        '<div className="flex items-center gap-3">',
        "  <span>Profile</span>",
        `  <Divider orientation="vertical" variant="${variant}" />`,
        "  <span>Billing</span>",
        "</div>",
      ].join("\n")

  return (
    <PlaygroundPanel
      ariaLabel="Divider playground preview"
      language="tsx"
      code={code}
      preview={
        horizontal ? (
          <div className="flex w-full max-w-80 flex-col gap-2 text-14-regular text-text-main-base">
            <p>Profile</p>
            <Divider variant={variant} />
            <p>Billing</p>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-14-regular text-text-main-base">
            <span>Profile</span>
            <Divider orientation="vertical" variant={variant} />
            <span>Billing</span>
          </div>
        )
      }
      controls={[
        {
          type: "segmented",
          label: "variant",
          value: variant,
          options: [
            { label: "solid", value: "solid" },
            { label: "dashed", value: "dashed" },
          ],
          onChange: (value) => setVariant(value as DividerVariant),
        },
        {
          type: "segmented",
          label: "orientation",
          value: orientation,
          options: [
            { label: "horizontal", value: "horizontal" },
            { label: "vertical", value: "vertical" },
          ],
          onChange: (value) => setOrientation(value as DividerOrientation),
        },
      ]}
    />
  )
}
