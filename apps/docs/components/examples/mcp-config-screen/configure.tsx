"use client"

import * as React from "react"
import { McpConfigScreen } from "@minthe/ui/blocks/mcp-config-screen"

export function McpConfigScreenDemo() {
  const [status, setStatus] = React.useState(
    "Switch clients or edit settings to see callbacks."
  )
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[620px] overflow-hidden rounded-lg border border-border">
        <McpConfigScreen
          onPageChange={(page) => setStatus(`Page: ${page}`)}
          onClientChange={(client) => setStatus(`Client: ${client}`)}
          onPublishChange={(enabled) =>
            setStatus(`Publishing: ${enabled ? "allowed" : "blocked"}`)
          }
          onAddDomain={(domain) => setStatus(`Added domain: ${domain}`)}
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
