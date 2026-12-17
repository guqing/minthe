"use client"

import { useState } from "react"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@minthe/ui/field"
import { Input } from "@minthe/ui/input"

export function FieldSettingsDemo() {
  const [siteName, setSiteName] = useState("素笺")
  const [domain, setDomain] = useState("")

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel>Site name</FieldLabel>
        <Input
          value={siteName}
          onValueChange={setSiteName}
          placeholder="素笺"
        />
        <FieldDescription>
          Shown in the browser tab and navigation.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Custom domain</FieldLabel>
        <Input
          value={domain}
          onValueChange={setDomain}
          placeholder="yourdomain.com/docs"
        />
        <FieldDescription>
          {domain ? `Live at ${domain}` : "Add a domain after publishing."}
        </FieldDescription>
      </Field>
    </div>
  )
}
