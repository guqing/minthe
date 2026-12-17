"use client"

import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@minthe/ui/scroll-area"

const LOG = [
  "GET /v1/projects/acme-docs/deployments 200",
  "POST /v1/projects/acme-docs/deployments 202",
  "GET /v1/projects/acme-docs/deployments/1482 200",
  "GET /v1/projects/acme-docs/deployments/1482/logs 200",
  "PATCH /v1/projects/acme-docs/settings 200",
  "GET /v1/projects/acme-docs/analytics 200",
  "DELETE /v1/projects/acme-docs/previews/search 204",
  "GET /v1/projects/acme-docs/domains 200",
]

export function ScrollAreaBothAxesDemo() {
  return (
    <ScrollArea className="h-40 w-60 max-w-full rounded-box-6 bg-surface-main-surface-1 after:shadow-weak">
      <ScrollAreaViewport
        aria-label="Request log"
        className="focus-visible:rounded-box-6"
      >
        <ScrollAreaContent className="w-max gap-1 p-3">
          {LOG.map((line) => (
            <code
              className="text-13-mono whitespace-pre text-text-main-base"
              key={line}
            >
              {line}
            </code>
          ))}
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar>
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
      <ScrollAreaScrollbar orientation="horizontal">
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
      <ScrollAreaCorner />
    </ScrollArea>
  )
}
