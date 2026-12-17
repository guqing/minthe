"use client"

import * as React from "react"
import { FileText, Folder } from "lucide-react"
import { Tree, type TreeItem } from "@minthe/ui/tree"

const items: TreeItem[] = [
  {
    id: "docs",
    label: "Docs",
    icon: <Folder />,
    defaultOpen: true,
    children: [
      {
        id: "getting-started",
        label: "Getting started",
        icon: <FileText />,
        href: "#tree-links",
      },
      {
        id: "components",
        label: "Components",
        icon: <FileText />,
        href: "#tree-links",
      },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Folder />,
    children: [
      {
        id: "billing",
        label: "Billing",
        icon: <FileText />,
        href: "#tree-links",
      },
    ],
  },
]

export function TreeLinksDemo() {
  const [selectedId, setSelectedId] = React.useState("getting-started")

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Tree
        items={items}
        defaultSelectedId="getting-started"
        aria-label="Linked pages"
        onSelect={(item) => setSelectedId(item.id)}
      />
      <p className="text-meta-sm text-muted-foreground">
        Selected link: {selectedId}
      </p>
    </div>
  )
}
