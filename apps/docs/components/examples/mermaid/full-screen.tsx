"use client"

import {
  CloseIcon,
  FullScreenIcon,
  MinusIcon,
  PlusIcon,
  ResetIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "./icons"
import { Mermaid, MermaidDialog } from "@minthe/ui/mermaid"

const SOURCE = `flowchart LR
  A[Write docs] --> B{Approved?}
  B -->|Yes| C[Publish]
  B -->|No| A`

export function MermaidFullScreenDemo() {
  return (
    <Mermaid.Root className="w-full" source={SOURCE}>
      <Mermaid.Header>
        <Mermaid.Title>Release flow</Mermaid.Title>
        <Mermaid.Actions>
          <Mermaid.ZoomOut>
            <ZoomOutIcon />
            <Mermaid.Label>Zoom out</Mermaid.Label>
          </Mermaid.ZoomOut>
          <Mermaid.ZoomIn>
            <ZoomInIcon />
            <Mermaid.Label>Zoom in</Mermaid.Label>
          </Mermaid.ZoomIn>
          <Mermaid.Expand>
            <FullScreenIcon />
            <Mermaid.Label>Open full screen</Mermaid.Label>
          </Mermaid.Expand>
        </Mermaid.Actions>
      </Mermaid.Header>
      <Mermaid.Canvas aria-label="Release flow" />
      <Mermaid.Error>
        This diagram could not be rendered.
        <Mermaid.ErrorMessage />
      </Mermaid.Error>
      <MermaidDialog.Root>
        <MermaidDialog.Header>
          <MermaidDialog.Title>Release flow</MermaidDialog.Title>
          <MermaidDialog.Close>
            <CloseIcon />
            <Mermaid.Label>Close</Mermaid.Label>
          </MermaidDialog.Close>
        </MermaidDialog.Header>
        <MermaidDialog.Canvas aria-label="Release flow">
          <MermaidDialog.Toolbar>
            <MermaidDialog.Zoom>
              <Mermaid.ZoomOut>
                <MinusIcon />
                <Mermaid.Label>Zoom out</Mermaid.Label>
              </Mermaid.ZoomOut>
              <MermaidDialog.ZoomLevel />
              <Mermaid.ZoomIn>
                <PlusIcon />
                <Mermaid.Label>Zoom in</Mermaid.Label>
              </Mermaid.ZoomIn>
            </MermaidDialog.Zoom>
            <MermaidDialog.Reset>
              <MermaidDialog.ResetIcon>
                <ResetIcon />
              </MermaidDialog.ResetIcon>
              Reset
            </MermaidDialog.Reset>
          </MermaidDialog.Toolbar>
        </MermaidDialog.Canvas>
      </MermaidDialog.Root>
    </Mermaid.Root>
  )
}
