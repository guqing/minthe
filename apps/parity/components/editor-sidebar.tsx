"use client"

import Link from "next/link"
import {
  FileText,
  Folder,
  Rocket,
  SlidersHorizontal,
  SquarePen,
  Tags,
} from "lucide-react"
import { Badge } from "@minthe-ui/ui/badge"
import { Button } from "@minthe-ui/ui/button"
import { Tree, type TreeItem } from "@minthe-ui/ui/tree"
import { navigation, seedPages, type DocPage } from "@/lib/prototype"
import { Sidebar, SidebarSection } from "./sidebar"

function pageLabel(page: DocPage) {
  if (page.title) return page.title
  if (page.slug === "readme") return "README.md"
  if (page.slug === "agents") return "AGENTS.md"
  return page.slug
}

function pageRow(label: string, page: DocPage): TreeItem["label"] {
  return (
    <span className="flex min-w-0 flex-1 items-center gap-1.5">
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {page.edited ? (
        <Badge variant="secondary" size="small" className="shrink-0">
          Edited
        </Badge>
      ) : null}
    </span>
  )
}

function buildItems(): TreeItem[] {
  const docPages = seedPages.filter((page) => !page.personal && !page.file)
  const filePages = seedPages.filter((page) => page.file)
  const personalPages = seedPages.filter((page) => page.personal)

  const navItems: TreeItem[] = navigation.map((group) => ({
    id: `group-${group.id}`,
    label: group.label,
    icon: <Folder />,
    defaultOpen: true,
    children: group.pages
      .map((slug) => docPages.find((page) => page.slug === slug))
      .filter((page): page is DocPage => Boolean(page))
      .map((page) => ({
        id: page.slug,
        label: pageRow(pageLabel(page), page),
        icon: page.group === "ship" ? <Rocket /> : <FileText />,
        href: `/editor?page=${page.slug}`,
      })),
  }))

  const filesItem: TreeItem = {
    id: "group-files",
    label: "Files",
    icon: <Folder />,
    defaultOpen: true,
    children: filePages.map((page) => ({
      id: page.slug,
      label: pageRow(pageLabel(page), page),
      icon: page.slug === "readme" ? <FileText /> : <Tags />,
      href: `/editor?page=${page.slug}`,
    })),
  }

  const personalItem: TreeItem = {
    id: "group-personal",
    label: "Personal",
    icon: <Folder />,
    defaultOpen: true,
    children: personalPages.map((page) => ({
      id: page.slug,
      label: pageRow(pageLabel(page), page),
      icon: <SquarePen />,
      href: `/editor?page=${page.slug}`,
    })),
  }

  return [...navItems, filesItem, personalItem]
}

export function EditorSidebar({ selectedId }: { selectedId: string }) {
  const items = buildItems()

  return (
    <Sidebar
      title="Navigation"
      footer={
        <div className="flex flex-col gap-2">
          <Button variant="secondary" size="base" className="w-full">
            Complete your setup
          </Button>
          <Button
            variant="secondary"
            size="base"
            className="w-full"
            render={<Link href="/editor" />}
            nativeButton={false}
          >
            <SlidersHorizontal aria-hidden="true" />
            Site configuration
          </Button>
          <Button
            variant="primary"
            size="base"
            className="w-full"
            render={<Link href="/editor?page=introduction" />}
            nativeButton={false}
          >
            <SquarePen aria-hidden="true" />
            New page
          </Button>
        </div>
      }
    >
      <SidebarSection>
        <Tree
          items={items}
          selectedId={selectedId}
          className="gap-0"
          aria-label="Documentation pages"
        />
      </SidebarSection>
    </Sidebar>
  )
}
