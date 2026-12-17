"use client"

import { Mermaid } from "@minthe/ui/mermaid"

const flowCode = `flowchart LR
  Docs --> Search
  Docs --> Editor
  Search --> Publish
  Editor --> Publish`

export function MermaidFlowchartDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Mermaid title="Publishing flow" code={flowCode} />
    </div>
  )
}
