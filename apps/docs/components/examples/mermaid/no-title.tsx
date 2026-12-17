"use client"

import { ZoomInIcon, ZoomOutIcon } from "./icons"
import { Mermaid } from "@minthe/ui/mermaid"

const SOURCE = `sequenceDiagram
  accTitle: Sign-in flow
  accDescr: The browser signs in through the API and gets a session cookie.
  Browser->>API: Sign in
  API->>IdP: Check credentials
  IdP-->>API: Token
  API-->>Browser: Session cookie`

export function MermaidNoTitleDemo() {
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
      <Mermaid.Canvas aria-label="Sign-in flow" />
    </Mermaid.Root>
  )
}
