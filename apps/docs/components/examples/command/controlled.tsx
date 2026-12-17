"use client"

import * as React from "react"
import { FileText, Settings } from "lucide-react"
import { Button } from "@minthe/ui/button"
import { Command, type CommandItemData } from "@minthe/ui/command"

const items: CommandItemData[] = [
  { value: "docs", label: "Docs", icon: <FileText /> },
  { value: "settings", label: "Settings", icon: <Settings /> },
]

export function CommandControlledDemo() {
  const [open, setOpen] = React.useState(true)
  const [selected, setSelected] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-2">
      <Command
        items={items}
        open={open}
        onOpenChange={setOpen}
        placeholder="Search pages..."
        onSelect={(item) => setSelected(item.label)}
      />
      <Button
        variant="secondary"
        size="base"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close list" : "Open list"}
      </Button>
      <p className="text-meta-sm text-muted-foreground">
        List: {open ? "open" : "closed"} · Selected: {selected ?? "none"}
      </p>
    </div>
  )
}
