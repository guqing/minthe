"use client"

import { McpConfigScreen } from "@minthe/ui/blocks/mcp-config-screen"

export function McpCredentialsPageDemo() {
  return (
    <div className="h-[560px] overflow-hidden rounded-lg border border-border">
      <McpConfigScreen defaultPage="credentials" />
    </div>
  )
}
