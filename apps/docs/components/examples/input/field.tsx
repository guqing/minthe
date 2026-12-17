"use client"

import { useState } from "react"
import { Input } from "@minthe/ui/input"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@minthe/ui/field"

export function InputFieldDemo() {
  const [domain, setDomain] = useState("")

  return (
    <Field className="max-w-sm">
      <FieldLabel>Custom domain</FieldLabel>
      <Input
        value={domain}
        onValueChange={setDomain}
        placeholder="yourdomain.com/docs"
      />
      <FieldDescription>
        {domain
          ? `Docs will be served from ${domain}.`
          : "Add a domain after publishing."}
      </FieldDescription>
    </Field>
  )
}
