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
            <ZoomOutIcon />
            <MermaidLabel>Zoom out</MermaidLabel>
          </MermaidZoomOut>
          <MermaidZoomIn>
            <ZoomInIcon />
            <MermaidLabel>Zoom in</MermaidLabel>
          </MermaidZoomIn>
          <MermaidExpand>
            <FullScreenIcon />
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
            <CloseIcon />
            <MermaidLabel>Close</MermaidLabel>
          </MermaidDialogClose>
        </MermaidDialogHeader>
        <MermaidDialogCanvas aria-label="Release flow">
          <MermaidDialogToolbar>
            <MermaidDialogZoom>
              <MermaidZoomOut>
                <MinusIcon />
                <MermaidLabel>Zoom out</MermaidLabel>
              </MermaidZoomOut>
              <MermaidDialogZoomLevel />
              <MermaidZoomIn>
                <PlusIcon />
                <MermaidLabel>Zoom in</MermaidLabel>
              </MermaidZoomIn>
            </MermaidDialogZoom>
            <MermaidDialogReset>
              <MermaidDialogResetIcon>
                <ResetIcon />
              </MermaidDialogResetIcon>
              Reset
            </MermaidDialogReset>
          </MermaidDialogToolbar>
        </MermaidDialogCanvas>
      </MermaidDialogRoot>
    </Mermaid>
  )
}
