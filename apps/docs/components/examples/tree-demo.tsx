"use client"

import { FileText, Folder, Rocket, Settings } from "lucide-react"
import { Tree, type TreeItem } from "@minthe/ui/tree"

const items: TreeItem[] = [
  {
    id: "start",
    label: "Getting Started",
    icon: <Rocket />,
    defaultOpen: true,
    children: [
      { id: "introduction", label: "Introduction", icon: <FileText />, href: "#" },
      { id: "quickstart", label: "Quickstart", icon: <FileText />, href: "#" },
    ],
  },
  {
    id: "writing",
    label: "Writing",
    icon: <Folder />,
    children: [
      { id: "components", label: "Components", icon: <FileText />, href: "#" },
      { id: "navigation", label: "Navigation", icon: <FileText />, href: "#" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings />,
    children: [
      { id: "site", label: "Site", icon: <FileText />, href: "#" },
    ],
  },
]

export function TreeDemo() {
  return (
    <div className="w-full max-w-xs rounded-lg bg-sidebar p-2">
      <Tree
        items={items}
        defaultSelectedId="introduction"
        defaultExpandedIds={["start"]}
        aria-label="Documentation pages"
      />
    </div>
  )
}
