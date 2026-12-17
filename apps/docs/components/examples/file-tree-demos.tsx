"use client"

import * as React from "react"
import {
  FileTree,
  type FileTreeItem,
} from "@minthe/ui/blocks/file-tree"

const baseItems: FileTreeItem[] = [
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

export function FileTreeDemo() {
  const [items, setItems] = React.useState<FileTreeItem[]>(baseItems)
  const [selected, setSelected] = React.useState("introduction")
  const [added, setAdded] = React.useState(0)
  const [lastMore, setLastMore] = React.useState("None")

  const addPage = (target?: FileTreeItem) => {
    const next = added + 1
    setAdded(next)
    const page: FileTreeItem = {
      id: `new-page-${next}`,
      label: `New page ${next}`,
    }
    setItems((current) =>
      current.map((item) =>
        target && item.id === target.id
          ? { ...item, children: [...(item.children ?? []), page] }
          : item
      )
    )
    setSelected(page.id)
  }

  return (
    <div className="flex h-[420px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <FileTree
        items={items}
        selectedId={selected}
        onSelect={(item) => setSelected(item.id)}
        onAdd={addPage}
        onMore={(item) => setLastMore(item.label as string)}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-6">
        <p className="text-meta text-muted-foreground">Selected page</p>
        <h3 className="text-subheading">{selected}</h3>
        <p className="text-body text-muted-foreground">
          Click a folder to toggle it. Hover a folder for the add action, or
          hover a row for the more action. Use the header button to collapse
          and re-expand the sidebar.
        </p>
        <p className="mt-auto text-meta-sm text-muted-foreground">
          More action: {lastMore}
        </p>
      </div>
    </div>
  )
}

export function FileTreeCollapsedDemo() {
  const [selected, setSelected] = React.useState("introduction")

  return (
    <div className="flex h-[360px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <FileTree
        items={baseItems}
        selectedId={selected}
        onSelect={(item) => setSelected(item.id)}
        onAdd={() => undefined}
        onMore={() => undefined}
        defaultOpen={false}
      />
      <div className="flex flex-1 items-center justify-center p-6 text-meta-sm text-muted-foreground">
        Expanded page: {selected}. Use the expand button on the left edge.
      </div>
    </div>
  )
}
