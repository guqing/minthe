"use client"

import { Mermaid } from "@minthe/ui/mermaid"

const pipelineCode = `flowchart TD
  Push --> Build
  Build --> Preview
  Preview --> Review
  Review -->|approved| Deploy
  Review -->|changes| Build`

export function MermaidExplainFlowInDocsDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Mermaid title="Preview build pipeline" code={pipelineCode} />
    </div>
  )
}
