"use client"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@minthe/ui/field"
import { Input } from "@minthe/ui/input"

export function FieldValidationDemo() {
  return (
    <Field
      className="max-w-sm"
      name="support-email"
      validationMode="onChange"
      validate={(value) => {
        const email = typeof value === "string" ? value : ""
        if (email.length === 0) return null
        return email.includes("@") ? null : "Enter a valid email address."
      }}
    >
      <FieldLabel>Support email</FieldLabel>
      <Input type="email" placeholder="support@example.com" />
      <FieldDescription>
        Visible to customers in the assistant panel.
      </FieldDescription>
      <FieldError />
    </Field>
  )
}
