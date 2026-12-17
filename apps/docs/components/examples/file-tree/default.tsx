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

function labelOf(item: FileTreeItem) {
  return typeof item.label === "string" ? item.label : item.id
}

export function FileTreeDefaultDemo() {
  const [items, setItems] = React.useState<FileTreeItem[]>(baseItems)
  const [selectedId, setSelectedId] = React.useState("introduction")
  const [selected, setSelected] = React.useState("Introduction")
  const [added, setAdded] = React.useState(0)
  const [sidebarOpen, setSidebarOpen] = React.useState(true)
  const [lastAction, setLastAction] = React.useState("None")

  const addPage = (target?: FileTreeItem) => {
    const next = added + 1
    setAdded(next)
    const page: FileTreeItem = {
      id: `new-page-${next}`,
      label: `New page ${next}`,
    }
    setItems((current) =>
      target
        ? current.map((item) =>
            item.id === target.id
              ? { ...item, children: [...(item.children ?? []), page] }
              : item
          )
        : [...current, page]
    )
    setSelectedId(page.id)
    setSelected(labelOf(page))
    setLastAction(`added ${labelOf(page)}${target ? ` to ${labelOf(target)}` : ""}`)
  }

  return (
    <div className="flex h-[420px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <FileTree
        items={items}
        selectedId={selectedId}
        defaultSelectedId="introduction"
        onSelect={(item) => {
          setSelectedId(item.id)
          setSelected(labelOf(item))
          setLastAction(`selected ${labelOf(item)}`)
        }}
        open={sidebarOpen}
        onOpenChange={(next) => {
          setSidebarOpen(next)
          setLastAction(next ? "sidebar expanded" : "sidebar collapsed")
        }}
        onAdd={addPage}
        onMore={(item) => setLastAction(`more: ${labelOf(item)}`)}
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
          Added pages: {added} · Last action: {lastAction}
        </p>
      </div>
    </div>
  )
}
