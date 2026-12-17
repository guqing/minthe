"use client"

import { ZoomInIcon, ZoomOutIcon } from "@/components/examples/mermaid/icons"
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
      ariaLabel="Mermaid playground preview"
      language="tsx"
      code={code}
      preview={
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
        </Mermaid>
      }
    />
  )
}
