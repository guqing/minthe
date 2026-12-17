"use client"

import * as React from "react"
import {
  FileTree,
  type FileTreeItem,
} from "@minthe/ui/blocks/file-tree"

const items: FileTreeItem[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    children: [
      { id: "introduction", label: "Introduction", edited: true },
      { id: "quickstart", label: "Quickstart" },
      { id: "legacy", label: "Legacy notes", disabled: true },
    ],
  },
  {
    id: "guides",
    label: "Guides",
    children: [
      { id: "components", label: "Components" },
      { id: "navigation", label: "Navigation" },
    ],
  },
]

export function FileTreeCustomChromeDemo() {
  const [selected, setSelected] = React.useState("introduction")
  const [status, setStatus] = React.useState("None")

  return (
    <div className="flex h-[380px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <FileTree
        title="Docs pages"
        items={items}
        selectedId={selected}
        onSelect={(item) => setSelected(item.id)}
        onAdd={(target) =>
          setStatus(target ? `Add under ${target.id}` : "Add top-level page")
        }
        onMore={(item) => setStatus(`More for ${item.id}`)}
        footer={
          <p className="px-1 text-meta-sm text-muted-foreground">
            12 pages · Edited page marked
          </p>
        }
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-6">
        <p className="text-meta text-muted-foreground">Selected page</p>
        <h3 className="text-subheading">{selected}</h3>
        <p className="text-body text-muted-foreground">
          The edited dot and disabled row come from item flags. The footer slot
          pins page metadata under the list.
        </p>
        <p className="mt-auto text-meta-sm text-muted-foreground">
          Feedback: {status}
        </p>
      </div>
    </div>
  )
}
