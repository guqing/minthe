"use client"

import { useState } from "react"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@minthe/ui/field"
import { Input } from "@minthe/ui/input"

export function FieldBasicDemo() {
  const [name, setName] = useState("")

  return (
    <Field className="max-w-sm">
      <FieldLabel>Site name</FieldLabel>
      <Input value={name} onValueChange={setName} placeholder="素笺" />
      <FieldDescription>
        {name
          ? `Shown as “${name}” in the browser tab.`
          : "Shown in the browser tab and navigation."}
      </FieldDescription>
    </Field>
  )
}
