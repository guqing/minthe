"use client"

import * as React from "react"
import { McpConfigScreen } from "@minthe/ui/blocks/mcp-config-screen"

export function McpConnectClientDemo() {
  const [status, setStatus] = React.useState(
    "Click Install connector to see the callback."
  )
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[620px] overflow-hidden rounded-lg border border-border">
        <McpConfigScreen
          defaultClient="claude"
          onInstallConnector={(client) =>
            setStatus(`Connector install opened for ${client}`)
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
