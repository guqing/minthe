"use client"

import * as React from "react"
import { CreditCard, FilePlus2, Mail, Search } from "lucide-react"
import {
  CommandPalette,
  type CommandPaletteCommand,
} from "@minthe/ui/blocks/command-palette"
import { Button } from "@minthe/ui/button"

const commands: CommandPaletteCommand[] = [
  {
    id: "create-page",
    label: "Create page",
    group: "Create",
    icon: <FilePlus2 />,
    keywords: "new draft add",
  },
  {
    id: "invite-editor",
    label: "Invite editor",
    group: "Create",
    icon: <Mail />,
    keywords: "team member email",
  },
  {
    id: "open-billing",
    label: "Open billing",
    group: "Account",
    icon: <CreditCard />,
    keywords: "plan invoice card",
  },
]

export function CommandPaletteCustomCommandsDemo() {
  const [lastSelected, setLastSelected] = React.useState("None")

  return (
    <div className="flex flex-col gap-3">
      <CommandPalette
        trigger={
          <Button variant="secondary" size="base">
            <Search />
            Find a command
          </Button>
        }
        commands={commands}
        placeholder="Search create and account actions"
        emptyLabel="No matching actions"
        title="Workspace actions"
        description="Create pages, invite editors, and manage billing."
        enableShortcut={false}
        onSelect={(command) => setLastSelected(command.label)}
      />
      <p className="text-meta-sm text-muted-foreground">
        Selected: {lastSelected}
      </p>
    </div>
  )
}
