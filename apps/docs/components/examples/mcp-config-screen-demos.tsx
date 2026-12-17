"use client"

import { McpConfigScreen } from "@minthe/ui/blocks/mcp-config-screen"

export function McpConfigScreenDemo() {
  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <McpConfigScreen />
    </div>
  )
}

export function McpCredentialsDemo() {
  return (
    <div className="h-[560px] overflow-hidden rounded-lg border border-border">
      <McpConfigScreen defaultPage="credentials" />
    </div>
  )
}
