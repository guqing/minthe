"use client"

import * as React from "react"
import { InboxScreen, type InboxItem } from "@minthe/ui/blocks/inbox-screen"

const ITEMS: InboxItem[] = [
  {
    id: "suggestion-1",
    section: "suggestion",
    category: "agent",
    kind: "Suggestion",
    title: "Update the quickstart install command",
    description: "The agent suggests replacing pnpm dlx with the new CLI flag.",
    page: "Quickstart",
    time: "2h ago",
    unread: true,
  },
  {
    id: "comment-1",
    section: "comment",
    category: "mentions",
    kind: "Comment",
    title: "You were mentioned in API authentication",
    description: "Can you confirm the new token header name?",
    page: "API authentication",
    time: "Yesterday",
    unread: true,
  },
]

export function InboxPopulatedPatternDemo() {
  const [status, setStatus] = React.useState(
    "Mark all as read or select an item."
  )
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[560px] overflow-hidden rounded-lg border border-border">
        <InboxScreen
          items={ITEMS}
          onMarkAllRead={() => setStatus("Marked all items as read")}
          onItemSelect={(item) => setStatus(`Open: ${item.title}`)}
        />
      </div>
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {status}
      </p>
    </div>
  )
}
