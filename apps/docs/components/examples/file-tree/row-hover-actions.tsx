"use client"

import * as React from "react"
import {
  FileTree,
  type FileTreeItem,
} from "@minthe/ui/blocks/file-tree"

const items: FileTreeItem[] = [
  {
    id: "pages",
    label: "Pages",
    children: [
      { id: "landing", label: "Landing" },
      { id: "pricing", label: "Pricing", edited: true },
    ],
  },
]

export function FileTreeRowHoverActionsDemo() {
  const [selected, setSelected] = React.useState("landing")
  const [action, setAction] = React.useState("None")

  return (
    <div className="flex h-[340px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <FileTree
        items={items}
        selectedId={selected}
        onSelect={(item) => setSelected(item.id)}
        onAdd={(folder) =>
          setAction(folder ? `Add page to ${folder.id}` : "Add page")
        }
        onMore={(item) => setAction(`Open menu for ${item.id}`)}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-6">
        <p className="text-meta text-muted-foreground">Row actions</p>
        <h3 className="text-subheading">Selected: {selected}</h3>
        <p className="text-body text-muted-foreground">
          Hover a row or focus it with Tab to reveal Add and More actions; each
          action works from the keyboard.
        </p>
        <p className="mt-auto text-meta-sm text-muted-foreground">
          Action: {action}
        </p>
      </div>
    </div>
  )
}
