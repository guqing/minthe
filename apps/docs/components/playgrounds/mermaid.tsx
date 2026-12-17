"use client"

import { ZoomIn, ZoomOut } from "lucide-react"
import {
  Mermaid,
  MermaidActions,
  MermaidCanvas,
  MermaidHeader,
  MermaidLabel,
  MermaidTitle,
  MermaidZoomIn,
  MermaidZoomOut,
} from "@minthe/ui/mermaid"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const SOURCE = `flowchart LR
  A[Write docs] --> B[Review] --> C[Publish]`

const code = `import {
  Mermaid,
  MermaidActions,
  MermaidCanvas,
  MermaidHeader,
  MermaidLabel,
  MermaidTitle,
  MermaidZoomIn,
  MermaidZoomOut,
} from "@minthe/ui/mermaid";

const SOURCE = \`flowchart LR
  A[Write docs] --> B[Review] --> C[Publish]\`;

<Mermaid className="w-full" source={SOURCE}>
  <MermaidHeader>
    <MermaidTitle>Publish flow</MermaidTitle>
    <MermaidActions>
      <MermaidZoomOut>
        <ZoomOutIcon />
        <MermaidLabel>Zoom out</MermaidLabel>
      </MermaidZoomOut>
      <MermaidZoomIn>
        <ZoomInIcon />
        <MermaidLabel>Zoom in</MermaidLabel>
      </MermaidZoomIn>
    </MermaidActions>
  </MermaidHeader>
  <MermaidCanvas aria-label="Publish flow" />
</Mermaid>`

export function MermaidPlayground() {
  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Mermaid className="w-full" source={SOURCE}>
          <MermaidHeader>
            <MermaidTitle>Publish flow</MermaidTitle>
            <MermaidActions>
              <MermaidZoomOut>
                <ZoomOut aria-hidden="true" size={16} />
                <MermaidLabel>Zoom out</MermaidLabel>
              </MermaidZoomOut>
              <MermaidZoomIn>
                <ZoomIn aria-hidden="true" size={16} />
                <MermaidLabel>Zoom in</MermaidLabel>
              </MermaidZoomIn>
            </MermaidActions>
          </MermaidHeader>
          <MermaidCanvas aria-label="Publish flow" />
        </Mermaid>
      }
    />
  )
}
