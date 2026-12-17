"use client"

import { useState } from "react"
import { Link } from "@minthe/ui/link"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function LinkPlayground() {
  const [iconLeft, setIconLeft] = useState(false)
  const [iconRight, setIconRight] = useState(false)
  const [truncate, setTruncate] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = [
    `import { Link } from "@minthe/ui/link";`,
    "",
    `<Link${disabled ? " disabled" : ""} href="#domains"${iconLeft ? " iconLeft" : ""}${iconRight ? " iconRight" : ""}${truncate ? " truncate" : ""}>`,
    "  Custom domain setup guide",
    "</Link>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <div className="w-full max-w-48">
          <Link
            disabled={disabled}
            href="#domains"
            iconLeft={iconLeft || undefined}
            iconRight={iconRight || undefined}
            truncate={truncate}
          >
            Custom domain setup guide
          </Link>
        </div>
      }
      controls={[
        {
          type: "switch",
          label: "iconLeft",
          checked: iconLeft,
          onChange: setIconLeft,
        },
        {
          type: "switch",
          label: "iconRight",
          checked: iconRight,
          onChange: setIconRight,
        },
        {
          type: "switch",
          label: "truncate",
          checked: truncate,
          onChange: setTruncate,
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
