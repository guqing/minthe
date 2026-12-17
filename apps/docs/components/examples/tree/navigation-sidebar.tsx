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

export function TreeNavigationSidebarDemo() {
  const [current, setCurrent] = React.useState("Introduction")

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <div className="rounded-lg bg-sidebar p-2">
        <p className="px-2 py-1.5 text-meta text-muted-foreground">Pages</p>
        <Tree
          items={items}
          defaultSelectedId="introduction"
          defaultExpandedIds={["start"]}
          aria-label="Documentation pages"
          onSelect={(item) => setCurrent(String(item.label))}
        />
      </div>
      <p className="text-meta-sm text-muted-foreground">
        Current page: {current}
      </p>
    </div>
  )
}
