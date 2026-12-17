"use client"

import { ScrollArea } from "@minthe/ui/scroll-area"

const lines = [
  "10:42:01 Build started",
  "10:42:04 Installing dependencies",
  "10:42:18 Generating docs manifest",
  "10:42:21 Compiling MDX",
  "10:42:26 Optimizing images",
  "10:42:31 Collecting page data",
  "10:42:35 Rendering static routes",
  "10:42:38 Build finished",
]

export function ScrollAreaPanelDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col overflow-hidden rounded-md border border-border">
      <div className="border-b border-border px-3 py-2 text-label text-foreground">
        Build log
      </div>
      <ScrollArea className="h-32">
        <div className="flex flex-col gap-1.5 p-3 font-mono text-code-sm text-muted-foreground">
          {lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
