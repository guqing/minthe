"use client"

import { useState } from "react"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@minthe/ui/field"
import { Input } from "@minthe/ui/input"
import { Switch } from "@minthe/ui/switch"

export function FieldDisabledDemo() {
  const [disabled, setDisabled] = useState(true)

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <label className="flex items-center justify-between gap-4 text-body">
        Disable field
        <Switch
          checked={disabled}
          onCheckedChange={setDisabled}
          aria-label="Disable field"
        />
      </label>
      <Field disabled={disabled}>
        <FieldLabel>Custom domain</FieldLabel>
        <Input defaultValue="yourdomain.com/docs" />
        <FieldDescription>
          Disabled fields ignore input and dim their label.
        </FieldDescription>
      </Field>
    </div>
  )
}
