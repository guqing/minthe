"use client"

import * as React from "react"
import { Command as CommandIcon, FileSearch, PanelLeft, Search } from "lucide-react"
import { Command, type CommandItemData } from "@minthe/ui/command"

const items: CommandItemData[] = [
  {
    value: "command-menu",
    label: "Open command menu",
    icon: <CommandIcon />,
    shortcut: "⌘K",
  },
  {
    value: "focus-search",
    label: "Focus search",
    icon: <Search />,
    shortcut: "/",
  },
  {
    value: "toggle-sidebar",
    label: "Toggle sidebar",
    icon: <PanelLeft />,
    shortcut: "⌘B",
  },
  {
    value: "go-to-file",
    label: "Go to file",
    icon: <FileSearch />,
    shortcut: "⌘P",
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
