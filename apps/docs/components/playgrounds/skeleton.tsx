"use client"

import { useState } from "react"
import { Skeleton, type SkeletonVariant } from "@minthe-ui/ui/skeleton"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function SkeletonPlayground() {
  const [variant, setVariant] = useState<SkeletonVariant>("shimmer")
  const variantAttr = variant === "static" ? ' variant="static"' : ""

  const code = [
    `import { Skeleton } from "@minthe-ui/ui/skeleton";`,
    "",
    '<div aria-busy="true" className="flex items-center gap-2.5">',
    `  <Skeleton className="size-8 rounded-full"${variantAttr} />`,
    '  <div className="flex flex-col gap-1.5">',
    `    <Skeleton className="h-4 w-32"${variantAttr} />`,
    `    <Skeleton className="h-3 w-20"${variantAttr} />`,
    "  </div>",
    "</div>",
  ].join("\n")

  return (
    <PlaygroundPanel
      ariaLabel="Skeleton playground preview"
      language="tsx"
      code={code}
      preview={
        <div aria-busy="true" className="flex items-center gap-2.5">
          <Skeleton className="size-8 rounded-full" variant={variant} />
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-32" variant={variant} />
            <Skeleton className="h-3 w-20" variant={variant} />
          </div>
        </div>
      }
      controls={[
        {
          type: "segmented",
          label: "variant",
          value: variant,
          options: [
            { label: "shimmer", value: "shimmer" },
            { label: "static", value: "static" },
          ],
          onChange: (value) => setVariant(value as SkeletonVariant),
        },
      ]}
    />
  )
}
