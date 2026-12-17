"use client"

import { ZoomInIcon, ZoomOutIcon } from "./icons"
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
      <MermaidError>
        This diagram could not be rendered.
        <MermaidErrorMessage />
      </MermaidError>
    </Mermaid>
  )
}
