"use client"

import { Separator } from "@minthe/ui/separator"

export function SeparatorSectionsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="text-label text-foreground">Publishing</span>
        <span className="text-meta-sm text-muted-foreground">
          Control how docs are built and deployed.
        </span>
      </div>
      <Separator />
      <div className="flex flex-col gap-1">
        <span className="text-label text-foreground">Domain</span>
        <span className="text-meta-sm text-muted-foreground">
          Connect a custom domain after publishing.
        </span>
      </div>
    </div>
  )
}
