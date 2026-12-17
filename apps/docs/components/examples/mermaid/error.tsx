"use client"

import { ZoomIn, ZoomOut } from "lucide-react"
import {
  Mermaid,
  MermaidActions,
  MermaidCanvas,
  MermaidError,
  MermaidErrorMessage,
  MermaidHeader,
  MermaidLabel,
  MermaidZoomIn,
  MermaidZoomOut,
} from "@minthe/ui/mermaid"

const SOURCE = `flowchart LR
  A[Write docs] --> B[Publish`

export function MermaidErrorDemo() {
  return (
    <Mermaid className="w-full" source={SOURCE}>
      <MermaidHeader>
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
      <MermaidError>
        This diagram could not be rendered.
        <MermaidErrorMessage />
      </MermaidError>
    </Mermaid>
  )
}
