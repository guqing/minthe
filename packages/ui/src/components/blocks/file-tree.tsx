"use client"

import * as React from "react"
import {
  FileText,
  Folder,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tree, type TreeItem } from "@/components/ui/tree"
import { cn } from "@/lib/cn"

export type FileTreeItem = {
  id: string
  label: React.ReactNode
  icon?: React.ReactNode
  href?: string
  children?: FileTreeItem[]
  defaultOpen?: boolean
  edited?: boolean
  disabled?: boolean
}

export type FileTreeProps = {
  items?: FileTreeItem[]
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (item: FileTreeItem) => void
  expandedIds?: string[]
  defaultExpandedIds?: string[]
  onExpandedChange?: (ids: string[]) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  title?: React.ReactNode
  headerActions?: React.ReactNode
  onAdd?: (item?: FileTreeItem) => void
  onMore?: (item: FileTreeItem) => void
  footer?: React.ReactNode
  ariaLabel?: string
  className?: string
}

const defaultFileTreeItems: FileTreeItem[] = [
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

function labelText(item: FileTreeItem) {
  return typeof item.label === "string" ? item.label : item.id
}

function findItem(items: FileTreeItem[], id: string): FileTreeItem | undefined {
  for (const item of items) {
    if (item.id === id) return item
    if (item.children) {
      const found = findItem(item.children, id)
      if (found) return found
    }
  }
  return undefined
}

function RowAction({
  label,
  icon,
  onClick,
}: {
  label: string
  icon: React.ReactNode
  onClick: () => void
}) {
  return (
    <span
      role="button"
      tabIndex={-1}
      aria-label={label}
      className="inline-flex size-6 items-center justify-center rounded-sm text-icon outline-none hover:bg-accent hover:text-foreground focus-visible:shadow-focus-ring [&_svg]:size-3.5"
      onClick={(event) => {
        event.stopPropagation()
        onClick()
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          event.stopPropagation()
          onClick()
        }
      }}
    >
      {icon}
    </span>
  )
}

function toTreeItems(
  items: FileTreeItem[],
  options: {
    onAdd?: (item?: FileTreeItem) => void
    onMore?: (item: FileTreeItem) => void
  }
): TreeItem[] {
  return items.map((item) => {
    const hasChildren = Boolean(item.children?.length)
    const actions =
      options.onAdd || options.onMore || item.edited ? (
        <>
          {item.edited ? (
            <span
              role="img"
              aria-label="Edited"
              className="inline-block size-1.5 rounded-full bg-brand"
            />
          ) : null}
          {hasChildren && options.onAdd ? (
            <RowAction
              label={`Add to ${labelText(item)}`}
              icon={<Plus />}
              onClick={() => options.onAdd?.(item)}
            />
          ) : null}
          {options.onMore ? (
            <RowAction
              label={`More actions for ${labelText(item)}`}
              icon={<MoreHorizontal />}
              onClick={() => options.onMore?.(item)}
            />
          ) : null}
        </>
      ) : undefined

    return {
      id: item.id,
      label: item.label,
      icon: item.icon ?? (hasChildren ? <Folder /> : <FileText />),
      href: item.href,
      disabled: item.disabled,
      defaultOpen: item.defaultOpen ?? true,
      actions,
      children: item.children
        ? toTreeItems(item.children, options)
        : undefined,
    }
  })
}

function FileTree({
  items = defaultFileTreeItems,
  selectedId,
  defaultSelectedId,
  onSelect,
  expandedIds,
  defaultExpandedIds,
  onExpandedChange,
  open,
  defaultOpen = true,
  onOpenChange,
  title = "Pages",
  headerActions,
  onAdd,
  onMore,
  footer,
  ariaLabel = "Pages",
  className,
}: FileTreeProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen
  const panelId = React.useId()

  const setOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const treeItems = React.useMemo(
    () => toTreeItems(items, { onAdd, onMore }),
    [items, onAdd, onMore]
  )

  if (!isOpen) {
    return (
      <aside
        data-slot="file-tree"
        data-component="file-tree"
        data-collapsed=""
        aria-label={ariaLabel}
        className={cn(
          "flex w-10 shrink-0 flex-col items-center border-r border-sidebar-border bg-sidebar py-2",
          className
        )}
      >
        <Button
          type="button"
          variant="ghost"
          size="small"
          shape="square"
          aria-label="Expand sidebar"
          aria-expanded={false}
          aria-controls={panelId}
          onClick={() => setOpen(true)}
        >
          <PanelLeftOpen />
        </Button>
      </aside>
    )
  }

  return (
    <aside
      id={panelId}
      data-slot="file-tree"
      data-component="file-tree"
      data-state="open"
      aria-label={ariaLabel}
      className={cn(
        "flex h-full min-h-0 w-70 shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 ease-out",
        className
      )}
    >
      <div
        data-slot="file-tree-header"
        className="flex h-12 shrink-0 items-center gap-1 px-2"
      >
        <span className="min-w-0 flex-1 truncate px-1.5 text-meta text-muted-foreground">
          {title}
        </span>
        {headerActions}
        {onAdd ? (
          <Button
            type="button"
            variant="ghost"
            size="small"
            shape="square"
            aria-label="Add page"
            onClick={() => onAdd()}
          >
            <Plus />
          </Button>
        ) : null}
        <Button
          type="button"
          variant="ghost"
          size="small"
          shape="square"
          aria-label="Collapse sidebar"
          aria-expanded={true}
          aria-controls={panelId}
          onClick={() => setOpen(false)}
        >
          <PanelLeftClose />
        </Button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        <Tree
          items={treeItems}
          selectedId={selectedId}
          defaultSelectedId={defaultSelectedId}
          expandedIds={expandedIds}
          defaultExpandedIds={defaultExpandedIds}
          onExpandedChange={onExpandedChange}
          onSelect={(treeItem) => {
            const original = findItem(items, treeItem.id)
            if (original) onSelect?.(original)
          }}
          aria-label={ariaLabel}
        />
      </div>
      {footer ? (
        <div
          data-slot="file-tree-footer"
          className="shrink-0 border-t border-sidebar-border p-2"
        >
          {footer}
        </div>
      ) : null}
    </aside>
  )
}

export { FileTree, defaultFileTreeItems }
