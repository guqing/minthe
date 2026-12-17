"use client"

import { Maximize, Minus, Plus, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react"
import {
  Mermaid,
  MermaidActions,
  MermaidCanvas,
  MermaidDialogCanvas,
  MermaidDialogClose,
  MermaidDialogHeader,
  MermaidDialogReset,
  MermaidDialogResetIcon,
  MermaidDialogRoot,
  MermaidDialogTitle,
  MermaidDialogToolbar,
  MermaidDialogZoom,
  MermaidDialogZoomLevel,
  MermaidError,
  MermaidErrorMessage,
  MermaidExpand,
  MermaidHeader,
  MermaidLabel,
  MermaidTitle,
  MermaidZoomIn,
  MermaidZoomOut,
} from "@minthe/ui/mermaid"

const SOURCE = `flowchart LR
  A[Write docs] --> B{Approved?}
  B -->|Yes| C[Publish]
  B -->|No| A`

export function MermaidFullScreenDemo() {
  return (
    <Mermaid className="w-full" source={SOURCE}>
      <MermaidHeader>
        <MermaidTitle>Release flow</MermaidTitle>
        <MermaidActions>
          <MermaidZoomOut>
            <ZoomOut aria-hidden="true" size={16} />
            <MermaidLabel>Zoom out</MermaidLabel>
          </MermaidZoomOut>
          <MermaidZoomIn>
            <ZoomIn aria-hidden="true" size={16} />
            <MermaidLabel>Zoom in</MermaidLabel>
          </MermaidZoomIn>
          <MermaidExpand>
            <Maximize aria-hidden="true" size={16} />
            <MermaidLabel>Open full screen</MermaidLabel>
          </MermaidExpand>
        </MermaidActions>
      </MermaidHeader>
      <MermaidCanvas aria-label="Release flow" />
      <MermaidError>
        This diagram could not be rendered.
        <MermaidErrorMessage />
      </MermaidError>
      <MermaidDialogRoot>
        <MermaidDialogHeader>
          <MermaidDialogTitle>Release flow</MermaidDialogTitle>
          <MermaidDialogClose>
            <X aria-hidden="true" size={16} />
            <MermaidLabel>Close</MermaidLabel>
          </MermaidDialogClose>
        </MermaidDialogHeader>
        <MermaidDialogCanvas aria-label="Release flow">
          <MermaidDialogToolbar>
            <MermaidDialogZoom>
              <MermaidZoomOut>
                <Minus aria-hidden="true" size={16} />
                <MermaidLabel>Zoom out</MermaidLabel>
              </MermaidZoomOut>
              <MermaidDialogZoomLevel />
              <MermaidZoomIn>
                <Plus aria-hidden="true" size={16} />
                <MermaidLabel>Zoom in</MermaidLabel>
              </MermaidZoomIn>
            </MermaidDialogZoom>
            <MermaidDialogReset>
              <MermaidDialogResetIcon>
                <RotateCcw aria-hidden="true" size={16} />
              </MermaidDialogResetIcon>
              Reset
            </MermaidDialogReset>
          </MermaidDialogToolbar>
        </MermaidDialogCanvas>
      </MermaidDialogRoot>
    </Mermaid>
  )
}
