"use client"

import { useState } from "react"
import { Input } from "@minthe/ui/input"

export function InputInvalidDemo() {
  const [email, setEmail] = useState("minthe.dev")
  const invalid = email.length > 0 && !email.includes("@")

  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Input
        id="input-invalid-email"
        type="email"
        value={email}
        onValueChange={setEmail}
        aria-invalid={invalid}
        aria-describedby={invalid ? "input-invalid-error" : undefined}
        placeholder="you@example.com"
        aria-label="Email address"
      />
      {invalid ? (
        <p id="input-invalid-error" className="text-meta-sm text-destructive">
          Enter an address with an @.
        </p>
      ) : (
        <p className="text-meta-sm text-muted-foreground">
          We use this only for account alerts.
        </p>
      )}
    </div>
  )
}
