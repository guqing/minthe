"use client"

import * as React from "react"
import { McpCredentialsEmptyState } from "@minthe/ui/blocks/mcp-config-screen"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"

export function McpCredentialsEmptyStateDemo() {
  const [preset, setPreset] = React.useState<string[]>(["default"])
  const isReadOnly = preset[0] === "readonly"
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <SegmentedControl
        aria-label="Credential access"
        value={preset}
        onValueChange={(value) => {
          const next = Array.isArray(value) ? value[0] : value
          if (typeof next === "string" && next) setPreset([next])
        }}
      >
        <SegmentedControlItem value="default">Default</SegmentedControlItem>
        <SegmentedControlItem value="readonly">
          Read-only gateway
        </SegmentedControlItem>
      </SegmentedControl>
      <div className="rounded-lg border border-border bg-card">
        {isReadOnly ? (
          <McpCredentialsEmptyState
            title="No read-only credentials yet"
            description="Create one to let a gateway read docs without write access."
          />
        ) : (
          <McpCredentialsEmptyState />
        )}
      </div>
    </div>
  )
}
