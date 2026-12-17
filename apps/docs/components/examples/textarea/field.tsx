"use client"

import { useState } from "react"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@minthe/ui/field"
import { Textarea } from "@minthe/ui/textarea"

export function TextareaFieldDemo() {
  const [value, setValue] = useState("")

  return (
    <Field className="max-w-sm">
      <FieldLabel>Page description</FieldLabel>
      <Textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Write a short description for this page."
      />
      <FieldDescription>
        Shown in search results and navigation previews.
      </FieldDescription>
    </Field>
  )
}
