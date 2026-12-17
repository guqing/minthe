"use client"

import * as React from "react"
import { BookOpen, FileText, Folder, LayoutDashboard, Settings } from "lucide-react"
import { Tree, type TreeItem } from "@minthe/ui/tree"

const items: TreeItem[] = [
  {
    id: "workspace",
    label: "Workspace",
    icon: <LayoutDashboard />,
    defaultOpen: true,
    children: [
      { id: "overview", label: "Overview", icon: <BookOpen /> },
      { id: "activity", label: "Activity", icon: <FileText /> },
    ],
  },
  {
    id: "guides",
    label: "Guides",
    icon: <Folder />,
    children: [
      { id: "getting-started", label: "Getting started", icon: <FileText /> },
      { id: "deploying", label: "Deploying", icon: <FileText /> },
    ],
  },
  {
    id: "account",
    label: "Account",
    icon: <Settings />,
    children: [{ id: "billing", label: "Billing", icon: <FileText /> }],
  },
]

export function TreeNavigationSidebarDemo() {
  const [current, setCurrent] = React.useState("Overview")

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <div className="rounded-lg bg-sidebar p-2">
        <p className="px-2 py-1.5 text-meta text-muted-foreground">Navigation</p>
        <Tree
          items={items}
          defaultSelectedId="overview"
          defaultExpandedIds={["workspace"]}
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
