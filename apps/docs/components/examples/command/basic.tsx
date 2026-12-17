"use client"

import * as React from "react"
import { FileText, Rocket, Settings } from "lucide-react"
import { Command, type CommandItemData } from "@minthe/ui/command"

const items: CommandItemData[] = [
  {
    value: "getting-started",
    label: "Getting started",
    icon: <Rocket />,
  },
  {
    value: "components",
    label: "Components",
    icon: <FileText />,
  },
  {
    value: "settings",
    label: "Settings",
    icon: <Settings />,
  },
]

export function CommandBasicDemo() {
  const [selected, setSelected] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Command
        items={items}
        defaultOpen
        placeholder="Search documentation..."
        onSelect={(item) => setSelected(item.label)}
      />
      <p className="text-meta-sm text-muted-foreground">
        Selected: {selected ?? "none"}
      </p>
    </div>
  )
}
