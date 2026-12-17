"use client"

import * as React from "react"
import { FileText, Mail, Settings } from "lucide-react"
import { Command, type CommandItemData } from "@minthe/ui/command"

const items: CommandItemData[] = [
  {
    value: "new-page",
    label: "Create a new page",
    icon: <FileText />,
    shortcut: "⌘N",
  },
  {
    value: "invite",
    label: "Invite a teammate",
    icon: <Mail />,
    shortcut: "⌘I",
  },
  {
    value: "settings",
    label: "Open workspace settings",
    icon: <Settings />,
    shortcut: "⌘,",
  },
]

export function CommandWorkspaceActionsDemo() {
  const [status, setStatus] = React.useState("Ready")

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Command
        items={items}
        defaultOpen
        placeholder="Search workspace actions..."
        emptyText="No matching actions"
        onSelect={(item) => setStatus(`Ran: ${item.label}`)}
      />
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
