"use client"

import { FileText, Folder, Settings } from "lucide-react"
import { Tree, type TreeItem } from "@minthe/ui/tree"
import { usePathname } from "next/navigation"
import {
  componentManifest,
  foundationManifest,
} from "@/content/component-manifest"
import { generatedComponentManifest } from "@/content/generated-component-manifest"

const groupOrder = [
  "Form controls",
  "Overlays",
  "Navigation",
  "Content",
  "Media",
  "Blocks",
  "Components",
]

function buildComponentGroups(): TreeItem[] {
  const groups = new Map<string, { slug: string; title: string }[]>()
  const seen = new Set<string>()

  function add(group: string, slug: string, title: string) {
    if (seen.has(slug)) return
    seen.add(slug)
    const list = groups.get(group) ?? []
    list.push({ slug, title })
    groups.set(group, list)
  }

  for (const item of componentManifest) {
    add("Form controls", item.slug, item.title)
  }
  for (const item of generatedComponentManifest) {
    add(item.group, item.slug, item.title)
  }

  return [...groups.entries()]
    .sort(([a], [b]) => {
      const ai = groupOrder.indexOf(a)
      const bi = groupOrder.indexOf(b)
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
    })
    .map(([group, items]) => ({
      id: `group-${group.toLowerCase().replace(/\s+/g, "-")}`,
      label: group,
      icon: <Folder />,
      defaultOpen: true,
      children: items.map((item) => ({
        id: `components/${item.slug}`,
        label: item.title,
        icon: <FileText />,
        href: `/docs/components/${item.slug}`,
      })),
    }))
}

const componentGroups = buildComponentGroups()

const items: TreeItem[] = [
  {
    id: "start",
    label: "Getting started",
    icon: <Folder />,
    defaultOpen: true,
    children: [
      { id: "docs", label: "Introduction", icon: <FileText />, href: "/docs" },
      {
        id: "for-agents",
        label: "For agents",
        icon: <FileText />,
        href: "/docs/for-agents",
      },
      {
        id: "changelog",
        label: "Changelog",
        icon: <FileText />,
        href: "/docs/changelog",
      },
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
  ...componentGroups,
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
