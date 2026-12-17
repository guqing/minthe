"use client"

import * as React from "react"
import { McpConfigScreen } from "@minthe/ui/blocks/mcp-config-screen"

export function McpCredentialsDemo() {
  const [status, setStatus] = React.useState(
    "Create a credential to see the callback."
  )
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[560px] overflow-hidden rounded-lg border border-border">
        <McpConfigScreen
          defaultPage="credentials"
          onCreateCredential={({ name }) =>
            setStatus(`Created credential: ${name}`)
          }
        />
      </div>
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {status}
      </p>
    </div>
  )
}
