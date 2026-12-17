"use client"

import { InboxScreen } from "@minthe/ui/blocks/inbox-screen"

export function InboxSectionEmptyDemo() {
  return (
    <div className="h-[560px] overflow-hidden rounded-lg border border-border">
      <InboxScreen defaultSection="suggestion" />
    </div>
  )
}
