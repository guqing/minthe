"use client"

import { useState } from "react"
import { Textarea } from "@minthe/ui/textarea"

export function TextareaStatesDemo() {
  const [value, setValue] = useState("")

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-invalid
        placeholder="Write a short description for this page."
        aria-label="Invalid description"
      />
      <Textarea
        defaultValue="Disabled fields keep their value visible."
        disabled
        aria-label="Disabled description"
      />
    </div>
  )
}
