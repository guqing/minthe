"use client"

import { Mermaid } from "@minthe/ui/mermaid"

const flowCode = `flowchart LR
  Docs --> Search
  Docs --> Editor
  Search --> Publish
  Editor --> Publish`

export function MermaidFlowDemo() {
  return <Mermaid title="Publishing flow" code={flowCode} />
}

export function MermaidSequenceDemo() {
  return (
    <Mermaid
      title="Publish sequence"
      code={`sequenceDiagram
  participant Author
  participant Review
  participant CDN
  Author->>Review: Open pull request
  Review-->>Author: Request changes
  Author->>Review: Address feedback
  Review->>CDN: Deploy preview`}
    />
  )
}
