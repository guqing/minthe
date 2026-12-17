"use client"

import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@minthe/ui/scroll-area"

const TAGS = [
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

export function ScrollAreaHorizontalDemo() {
  return (
    <ScrollArea className="w-full max-w-80 rounded-box-6 bg-surface-main-surface-1 after:shadow-weak">
      <ScrollAreaViewport
        aria-label="Topics"
        className="focus-visible:rounded-box-6"
      >
        <ScrollAreaContent className="w-max flex-row gap-2 p-3">
          {TAGS.map((tag) => (
            <span
              className="shrink-0 rounded-box-6 bg-surface-main-surface-sunken-1 px-3 py-1.5 text-14-regular text-text-main-base"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar orientation="horizontal">
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
    </ScrollArea>
  )
}
