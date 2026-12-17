"use client"

import * as React from "react"
import { InboxScreen, type InboxItem } from "@minthe/ui/blocks/inbox-screen"

const SAMPLE_ITEMS: InboxItem[] = [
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
  {
    id: "request-1",
    section: "request",
    category: "requests",
    kind: "Request",
    title: "Alex requested edit access",
    unread: false,
  },
  {
    id: "verification-1",
    section: "verification",
    category: "needs-verification",
    kind: "Verification",
    title: "Webhooks page needs verification",
    time: "3 days ago",
    unread: true,
  },
]

export function InboxPopulatedDemo() {
  const [status, setStatus] = React.useState(
    "Select an item or use the More actions menu."
  )
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[560px] overflow-hidden rounded-lg border border-border">
        <InboxScreen
          items={SAMPLE_ITEMS}
          defaultSection="all"
          onDateRangeChange={(range) => setStatus(`Date range: ${range}`)}
          onMarkAllRead={() => setStatus("Marked all items as read")}
          onItemSelect={(item) => setStatus(`Selected: ${item.title}`)}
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
