"use client"

import { useState } from "react"
import { Link } from "@minthe-ui/ui/link"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Link } from "@minthe-ui/ui/link";

<Link href="#domains">
  Custom domain setup guide
</Link>`

function ArrowLeft() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
      width="16"
      className="rtl:rotate-180"
    >
      <path d="M13.25 8H2.75M7 3.75 2.75 8 7 12.25" />
    </svg>
  )
}

export function LinkPlayground() {
  const [iconLeft, setIconLeft] = useState(false)
  const [iconRight, setIconRight] = useState(false)
  const [truncate, setTruncate] = useState(false)
  const [disabled, setDisabled] = useState(false)

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Link playground preview"
      code={code}
      preview={
        <div className="w-full max-w-48">
          <Link
            href="#domains"
            iconLeft={iconLeft ? <ArrowLeft /> : undefined}
            iconRight={iconRight}
            truncate={truncate}
            disabled={disabled}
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
