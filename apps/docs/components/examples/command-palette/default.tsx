"use client"

import * as React from "react"
import { FileText, Keyboard, Settings, Sparkles } from "lucide-react"
import {
  CommandPalette,
  type CommandPaletteCommand,
} from "@minthe/ui/blocks/command-palette"
import { Button } from "@minthe/ui/button"

const commands: CommandPaletteCommand[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    group: "Pages",
    icon: <FileText />,
    keywords: "introduction home",
  },
  {
    id: "quickstart",
    label: "Quickstart",
    group: "Pages",
    icon: <FileText />,
    keywords: "install setup",
  },
  {
    id: "shortcuts",
    label: "Keyboard shortcuts",
    group: "Actions",
    icon: <Keyboard />,
    shortcut: "?",
  },
  {
    id: "agent",
    label: "Open agent",
    group: "Actions",
    icon: <Sparkles />,
    shortcut: "⌘J",
  },
  {
    id: "site",
    label: "Site settings",
    group: "Settings",
    icon: <Settings />,
    keywords: "configuration",
  },
]

export function CommandPaletteDefaultDemo() {
  const [lastSelected, setLastSelected] = React.useState("None")

  return (
    <div className="flex flex-col gap-3">
      <CommandPalette
        trigger={
          <Button variant="secondary" size="base">
            Open command palette
          </Button>
        }
        commands={commands}
        onSelect={(command) => setLastSelected(command.label)}
      />
      <p className="text-meta-sm text-muted-foreground">
        Press ⌘K or Ctrl K to open. Selected: {lastSelected}
      </p>
    </div>
  )
}
