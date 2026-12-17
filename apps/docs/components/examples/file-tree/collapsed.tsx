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
      { id: "introduction", label: "Introduction" },
      { id: "quickstart", label: "Quickstart" },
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

export function FileTreeCollapsedDemo() {
  const [selected, setSelected] = React.useState("Introduction")

  return (
    <div className="flex h-[360px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <FileTree
        items={items}
        defaultOpen={false}
        defaultSelectedId="introduction"
        onSelect={(item) =>
          setSelected(typeof item.label === "string" ? item.label : item.id)
        }
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-6">
        <p className="text-meta text-muted-foreground">Collapsed sidebar</p>
        <h3 className="text-subheading">Selected page: {selected}</h3>
        <p className="text-body text-muted-foreground">
          The sidebar starts as a 40px handle. Use the expand button to reveal
          the 280px page list.
        </p>
      </div>
    </div>
  )
}
