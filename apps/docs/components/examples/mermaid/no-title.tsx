"use client"

import { ZoomIn, ZoomOut } from "lucide-react"
import {
  Mermaid,
  MermaidActions,
  MermaidCanvas,
  MermaidHeader,
  MermaidLabel,
  MermaidZoomIn,
  MermaidZoomOut,
} from "@minthe/ui/mermaid"

const SOURCE = `sequenceDiagram
  accTitle: Sign-in flow
  accDescr: The browser signs in through the API and gets a session cookie.
  Browser->>API: Sign in
  API->>IdP: Check credentials
  IdP-->>API: Token
  API-->>Browser: Session cookie`

export function MermaidNoTitleDemo() {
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
      <MermaidCanvas aria-label="Sign-in flow" />
    </Mermaid>
  )
}
