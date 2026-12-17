"use client"

import { Mermaid } from "@minthe/ui/mermaid"

const lifecycleCode = `flowchart TD
  Request --> Cache
  Cache -->|hit| Response
  Cache -->|miss| Render
  Render --> Response`

export function MermaidWithoutZoomDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Mermaid
        title="Request lifecycle"
        code={lifecycleCode}
        zoomable={false}
        fullscreen={false}
      />
    </div>
  )
}
