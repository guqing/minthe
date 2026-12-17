"use client"

import * as React from "react"
import { FileText, Folder, Rocket, Settings } from "lucide-react"
import { Tree, type TreeItem } from "@minthe/ui/tree"

const items: TreeItem[] = [
  {
    id: "start",
    label: "Getting Started",
    icon: <Rocket />,
    defaultOpen: true,
    children: [
      { id: "introduction", label: "Introduction", icon: <FileText /> },
      { id: "quickstart", label: "Quickstart", icon: <FileText /> },
    ],
  },
  {
    id: "writing",
    label: "Writing",
    icon: <Folder />,
    children: [
      { id: "components", label: "Components", icon: <FileText /> },
      { id: "navigation", label: "Navigation", icon: <FileText /> },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings />,
    children: [{ id: "site", label: "Site", icon: <FileText /> }],
  },
]

export function TreeBasicDemo() {
  const [selectedId, setSelectedId] = React.useState("introduction")
  const [expanded, setExpanded] = React.useState<string[]>(["start"])

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Tree
        items={items}
        defaultSelectedId="introduction"
        defaultExpandedIds={["start"]}
        aria-label="Documentation pages"
        onSelect={(item) => setSelectedId(item.id)}
        onExpandedChange={setExpanded}
      />
      <p className="text-meta-sm text-muted-foreground">
        Selected: {selectedId} · Expanded: {expanded.join(", ") || "none"}
      </p>
    </div>
  )
}
