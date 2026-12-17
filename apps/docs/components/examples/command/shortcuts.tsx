"use client"

import * as React from "react"
import { FileText, Plus, Search, Settings } from "lucide-react"
import { Command, type CommandItemData } from "@minthe/ui/command"

const items: CommandItemData[] = [
  {
    value: "new-page",
    label: "New page",
    icon: <Plus />,
    shortcut: "⌘N",
  },
  {
    value: "search",
    label: "Search docs",
    icon: <Search />,
    shortcut: "⌘K",
  },
  {
    value: "open-settings",
    label: "Open settings",
    icon: <Settings />,
    shortcut: "⌘,",
  },
  {
    value: "new-draft",
    label: "New draft",
    icon: <FileText />,
    shortcut: "⌘D",
  },
]

export function CommandShortcutsDemo() {
  const [lastAction, setLastAction] = React.useState("none")

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Command
        items={items}
        defaultOpen
        placeholder="Type a command..."
        onSelect={(item) => setLastAction(item.label)}
      />
      <p className="text-meta-sm text-muted-foreground">
        Last command: {lastAction}
      </p>
    </div>
  )
}
