"use client"

import { useState } from "react"
import { Input } from "@minthe/ui/input"

export function InputAlignFontDemo() {
  const [amount, setAmount] = useState("1280")
  const [projectId, setProjectId] = useState("proj_8f2a")

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Input
          align="end"
          value={amount}
          onValueChange={setAmount}
          aria-label="Monthly budget"
        />
        <span className="text-meta-sm text-muted-foreground">
          Right-aligned with tabular numbers.
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <Input
          font="code"
          value={projectId}
          onValueChange={setProjectId}
          aria-label="Project ID"
        />
        <span className="text-meta-sm text-muted-foreground">
          Monospace for identifiers.
        </span>
      </div>
    </div>
  )
}
