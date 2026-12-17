"use client"

import * as React from "react"
import { InboxList, type InboxItem } from "@minthe/ui/blocks/inbox-screen"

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
  {
    id: "request-1",
    section: "request",
    category: "requests",
    kind: "Request",
    title: "Alex requested edit access",
    unread: false,
  },
]

export function InboxListDemo() {
  const [selected, setSelected] = React.useState<InboxItem | null>(null)
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <InboxList items={ITEMS} onItemSelect={setSelected} />
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {selected ? `Selected: ${selected.title}` : "Select an item."}
      </p>
    </div>
  )
}
