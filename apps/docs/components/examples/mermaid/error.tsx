"use client"

import { ZoomInIcon, ZoomOutIcon } from "./icons"
import { Mermaid } from "@minthe/ui/mermaid"

const SOURCE = `flowchart LR
  A[Write docs] --> B[Publish`

export function MermaidErrorDemo() {
  return (
    <Mermaid.Root className="w-full" source={SOURCE}>
      <Mermaid.Header>
        <Mermaid.Actions>
          <Mermaid.ZoomOut>
            <ZoomOutIcon />
            <Mermaid.Label>Zoom out</Mermaid.Label>
          </Mermaid.ZoomOut>
          <Mermaid.ZoomIn>
            <ZoomInIcon />
            <Mermaid.Label>Zoom in</Mermaid.Label>
          </Mermaid.ZoomIn>
        </Mermaid.Actions>
      </Mermaid.Header>
      <Mermaid.Canvas aria-label="Publish flow" />
      <Mermaid.Error>
        This diagram could not be rendered.
        <Mermaid.ErrorMessage />
      </Mermaid.Error>
    </Mermaid.Root>
  )
}
