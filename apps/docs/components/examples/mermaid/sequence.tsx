"use client"

import { Mermaid } from "@minthe/ui/mermaid"

const sequenceCode = `sequenceDiagram
  participant Author
  participant Review
  participant CDN
  Author->>Review: Open pull request
  Review-->>Author: Request changes
  Author->>Review: Address feedback
  Review->>CDN: Deploy preview`

export function MermaidSequenceDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Mermaid title="Publish sequence" code={sequenceCode} />
    </div>
  )
}
