"use client"

import { useState } from "react"
import { Input } from "@minthe/ui/input"

export function InputBasicDemo() {
  const [value, setValue] = useState("")

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Input
        value={value}
        onValueChange={setValue}
        placeholder="yourdomain.com/docs"
        aria-label="Site URL"
      />
      <span className="text-meta-sm text-muted-foreground">
        Preview: {value || "yourdomain.com/docs"}
      </span>
    </div>
  )
}
