"use client"

import * as React from "react"
import { FileText, Folder, Rocket } from "lucide-react"
import { Button } from "@minthe/ui/button"
import { Tree, type TreeItem } from "@minthe/ui/tree"

const items: TreeItem[] = [
  {
    id: "guides",
    label: "Guides",
    icon: <Rocket />,
    children: [
      { id: "install", label: "Install", icon: <FileText /> },
      { id: "upgrade", label: "Upgrade", icon: <FileText /> },
    ],
  },
  {
    id: "api",
    label: "API",
    icon: <Folder />,
    children: [
      { id: "components", label: "Components", icon: <FileText /> },
      { id: "tokens", label: "Tokens", icon: <FileText /> },
    ],
  },
]

const expandableIds = ["guides", "api"]

export function TreeControlledDemo() {
  const [selectedId, setSelectedId] = React.useState("install")
  const [expandedIds, setExpandedIds] = React.useState<string[]>(["guides"])

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="small"
          onClick={() => setExpandedIds(expandableIds)}
        >
          Expand all
        </Button>
        <Button
          variant="secondary"
          size="small"
          onClick={() => setExpandedIds([])}
        >
          Collapse all
        </Button>
      </div>
      <Tree
        items={items}
        selectedId={selectedId}
        expandedIds={expandedIds}
        aria-label="Controlled documentation tree"
        onSelect={(item) => setSelectedId(item.id)}
        onExpandedChange={setExpandedIds}
      />
      <p className="text-meta-sm text-muted-foreground">
        Selected: {selectedId} · Expanded: {expandedIds.join(", ") || "none"}
      </p>
    </div>
  )
}
