"use client"

import { FileText, Folder, Settings } from "lucide-react"
import { Tree, type TreeItem } from "@minthe/ui/tree"
import { usePathname } from "next/navigation"
import {
  componentManifest,
  foundationManifest,
} from "@/content/component-manifest"

const items: TreeItem[] = [
  {
    id: "start",
    label: "Getting started",
    icon: <Folder />,
    defaultOpen: true,
    children: [
      { id: "docs", label: "Introduction", icon: <FileText />, href: "/docs" },
    ],
  },
  {
    id: "foundations",
    label: "Foundations",
    icon: <Folder />,
    defaultOpen: true,
    children: foundationManifest.map((foundation) => ({
      id: `foundations/${foundation.slug}`,
      label: foundation.title,
      icon: <FileText />,
      href: `/docs/foundations/${foundation.slug}`,
    })),
  },
  {
    id: "components",
    label: "Components",
    icon: <Folder />,
    defaultOpen: true,
    children: componentManifest.map((component) => ({
      id: `components/${component.slug}`,
      label: component.title,
      icon: <FileText />,
      href: `/docs/components/${component.slug}`,
    })),
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings />,
    children: [
      {
        id: "settings/registry",
        label: "Registry",
        icon: <FileText />,
        href: "/docs/settings/registry",
      },
    ],
  },
]

export function DocsSidebar() {
  const pathname = usePathname()
  const selected =
    pathname === "/docs" ? "docs" : pathname.replace(/^\/docs\//, "")

  return (
    <Tree
      items={items}
      selectedId={selected}
      aria-label="Documentation navigation"
    />
  )
}
