"use client"

import * as React from "react"
import { FileText, Keyboard, Settings } from "lucide-react"
import {
  CommandPalette,
  type CommandPaletteCommand,
} from "@minthe/ui/blocks/command-palette"
import { Button } from "@minthe/ui/button"

const commands: CommandPaletteCommand[] = [
  {
    id: "intro",
    label: "Getting Started",
    group: "Pages",
    icon: <FileText />,
  },
  {
    id: "quickstart",
    label: "Quickstart",
    group: "Pages",
    icon: <FileText />,
  },
  {
    id: "agent",
    label: "Open agent",
    group: "Actions",
    icon: <Keyboard />,
    shortcut: "⌘J",
  },
  {
    id: "shortcuts",
    label: "Keyboard shortcuts",
    group: "Actions",
    icon: <Keyboard />,
    shortcut: "?",
  },
  {
    id: "site",
    label: "Site settings",
    group: "Settings",
    icon: <Settings />,
  },
]

export function CommandPaletteWorkspaceActionsDemo() {
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex flex-col gap-3">
      <CommandPalette
        trigger={
          <Button variant="primary" size="base">
            Quick actions
          </Button>
        }
        commands={commands}
        enableShortcut={false}
        onSelect={(command) => setLastAction(`Ran ${command.label}`)}
      />
      <p className="text-meta-sm text-muted-foreground">
        Last action: {lastAction}
      </p>
    </div>
  )
}
