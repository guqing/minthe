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
  },
  {
    id: "quickstart",
    label: "Quickstart",
    group: "Pages",
    icon: <FileText />,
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
  },
]

export function CommandPaletteControlledDemo() {
  const [open, setOpen] = React.useState(false)
  const [lastSelected, setLastSelected] = React.useState("None")

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          size="base"
          onClick={() => setOpen(true)}
        >
          Show palette
        </Button>
        <span className="text-meta-sm text-muted-foreground">
          State: {open ? "open" : "closed"}
        </span>
      </div>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        commands={commands}
        enableShortcut={false}
        onSelect={(command) => setLastSelected(command.label)}
      />
      <p className="text-meta-sm text-muted-foreground">
        Selected: {lastSelected}
      </p>
    </div>
  )
}
