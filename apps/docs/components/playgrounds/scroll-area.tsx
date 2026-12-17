"use client"

import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@minthe/ui/scroll-area"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const PAGES = [
  "Introduction",
  "Quickstart",
  "Authentication",
  "Webhooks",
  "Rate limits",
  "Pagination",
  "Errors",
  "Versioning",
  "SDKs",
  "Changelog",
]

const code = `import { ScrollArea, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaViewport } from "@minthe/ui/scroll-area";

const PAGES = [
  "Introduction",
  "Quickstart",
  "Authentication",
  "Webhooks",
  "Rate limits",
  "Pagination",
  "Errors",
  "Versioning",
  "SDKs",
  "Changelog",
];

const ScrollAreaHero = () => (
  <ScrollArea className="h-48 w-60 max-w-full rounded-box-6 bg-surface-main-surface-1 after:shadow-weak">
    <ScrollAreaViewport
      aria-label="Pages"
      className="focus-visible:rounded-box-6"
    >
      <ScrollAreaContent className="gap-2 p-3">
        {PAGES.map((page) => (
          <span className="text-14-regular text-text-main-base" key={page}>
            {page}
          </span>
        ))}
      </ScrollAreaContent>
    </ScrollAreaViewport>
    <ScrollAreaScrollbar>
      <ScrollAreaThumb />
    </ScrollAreaScrollbar>
  </ScrollArea>
);`

export function ScrollAreaPlayground() {
  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      ariaLabel="Scroll area playground preview"
      preview={
        <ScrollArea className="h-48 w-60 max-w-full rounded-box-6 bg-surface-main-surface-1 after:shadow-weak">
          <ScrollAreaViewport
            aria-label="Pages"
            className="focus-visible:rounded-box-6"
          >
            <ScrollAreaContent className="gap-2 p-3">
              {PAGES.map((page) => (
                <span
                  className="text-14-regular text-text-main-base"
                  key={page}
                >
                  {page}
                </span>
              ))}
            </ScrollAreaContent>
          </ScrollAreaViewport>
          <ScrollAreaScrollbar>
            <ScrollAreaThumb />
          </ScrollAreaScrollbar>
        </ScrollArea>
      }
    />
  )
}
