"use client"

import * as React from "react"
import {
  ChevronRight,
  FileText,
  Folder,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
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

function collectDefaultExpanded(items: FileTreeItem[], acc: string[] = []) {
  for (const item of items) {
    if (item.children?.length && item.defaultOpen !== false) acc.push(item.id)
    if (item.children) collectDefaultExpanded(item.children, acc)
  }
  return acc
}

function firstItemId(items: FileTreeItem[]): string | undefined {
  return items[0]?.id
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
    <Button
      type="button"
      variant="ghost"
      size="small"
      shape="square"
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation()
        onClick()
      }}
    >
      {icon}
    </Button>
  )
}

type RowContext = {
  selected: string | undefined
  tabbableId: string | undefined
  expanded: string[]
  onSelect: (item: FileTreeItem) => void
  onToggle: (id: string, open?: boolean) => void
  onFocusRow: (id: string) => void
  onAdd?: (item?: FileTreeItem) => void
  onMore?: (item: FileTreeItem) => void
}

function FileTreeRow({
  item,
  depth,
  ctx,
}: {
  item: FileTreeItem
  depth: number
  ctx: RowContext
}) {
  const hasChildren = Boolean(item.children?.length)
  const isSelected = ctx.selected === item.id
  const isExpanded = ctx.expanded.includes(item.id)
  const indent = { paddingLeft: depth * 16 + 6 }

  const rowWrapperClassName = cn(
    "group/row relative flex items-center",
    "[&>[data-tree-row]]:w-full [&>[data-tree-row]]:justify-start [&>[data-tree-row]]:gap-1.5 [&>[data-tree-row]]:rounded-sm [&>[data-tree-row]]:px-1.5 [&>[data-tree-row]]:text-body [&>[data-tree-row]]:font-normal",
    isSelected &&
      "[&>[data-tree-row]]:bg-accent [&>[data-tree-row]]:text-foreground"
  )

  const content = (
    <>
      {hasChildren ? (
        <ChevronRight
          className={cn(
            "size-3.5 shrink-0 text-icon transition-transform duration-200 ease-out",
            isExpanded && "rotate-90"
          )}
        />
      ) : (
        <span className="size-3.5 shrink-0" />
      )}
      <span className="shrink-0 text-icon [&_svg]:size-4" aria-hidden="true">
        {item.icon ?? (hasChildren ? <Folder /> : <FileText />)}
      </span>
      <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
    </>
  )

  const rowProps = {
    "data-tree-row": true,
    "data-tree-id": item.id,
    tabIndex: ctx.tabbableId === item.id ? 0 : -1,
    style: indent,
    disabled: item.disabled,
    onFocus: () => ctx.onFocusRow(item.id),
  }

  const hasActions =
    item.edited || (hasChildren && Boolean(ctx.onAdd)) || Boolean(ctx.onMore)

  const actions = hasActions ? (
    <div
      data-slot="file-tree-row-actions"
      className="absolute top-1/2 right-1 flex -translate-y-1/2 items-center gap-0.5 opacity-0 transition-opacity group-hover/row:opacity-100 group-focus-within/row:opacity-100 [&_button]:size-6 [&_button]:rounded-sm [&_button]:text-icon [&_button_svg]:size-3.5"
    >
      {item.edited ? (
        <span
          role="img"
          aria-label="Edited"
          className="mx-1 inline-block size-1.5 rounded-full bg-brand"
        />
      ) : null}
      {hasChildren && ctx.onAdd ? (
        <RowAction
          label={`Add to ${labelText(item)}`}
          icon={<Plus />}
          onClick={() => ctx.onAdd?.(item)}
        />
      ) : null}
      {ctx.onMore ? (
        <RowAction
          label={`More actions for ${labelText(item)}`}
          icon={<MoreHorizontal />}
          onClick={() => ctx.onMore?.(item)}
        />
      ) : null}
    </div>
  ) : null

  const trigger = hasChildren ? (
    <CollapsibleTrigger
      render={<Button variant="ghost" size="base" {...rowProps} />}
      onClick={() => ctx.onSelect(item)}
    >
      {content}
    </CollapsibleTrigger>
  ) : (
    <Button
      variant="ghost"
      size="base"
      {...rowProps}
      onClick={() => ctx.onSelect(item)}
      {...(item.href
        ? { render: <a href={item.href} />, nativeButton: false }
        : {})}
    >
      {content}
    </Button>
  )

  if (hasChildren) {
    return (
      <li
        role="treeitem"
        aria-selected={isSelected}
        aria-expanded={isExpanded}
        aria-disabled={item.disabled || undefined}
      >
        <Collapsible
          open={isExpanded}
          onOpenChange={(open) => ctx.onToggle(item.id, open)}
          disabled={item.disabled}
        >
          <div data-slot="file-tree-row-wrapper" className={rowWrapperClassName}>
            {trigger}
            {actions}
          </div>
          <CollapsibleContent>
            <ul role="group" className="flex flex-col gap-0.5">
              {item.children?.map((child) => (
                <FileTreeRow
                  key={child.id}
                  item={child}
                  depth={depth + 1}
                  ctx={ctx}
                />
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      </li>
    )
  }

  return (
    <li
      role="treeitem"
      aria-selected={isSelected}
      aria-disabled={item.disabled || undefined}
    >
      <div data-slot="file-tree-row-wrapper" className={rowWrapperClassName}>
        {trigger}
        {actions}
      </div>
    </li>
  )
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
  const listId = React.useId()

  const [internalSelected, setInternalSelected] = React.useState(
    defaultSelectedId
  )
  const selected = selectedId ?? internalSelected

  const [tabbableId, setTabbableId] = React.useState<string | undefined>(
    () => selectedId ?? defaultSelectedId ?? firstItemId(items)
  )
  React.useEffect(() => {
    if (selectedId) setTabbableId(selectedId)
  }, [selectedId])

  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(
    () => defaultExpandedIds ?? collectDefaultExpanded(items)
  )
  const expanded = expandedIds ?? internalExpanded

  const setOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const select = (item: FileTreeItem) => {
    if (item.disabled) return
    if (selectedId === undefined) setInternalSelected(item.id)
    setTabbableId(item.id)
    onSelect?.(item)
  }

  const toggle = (id: string, nextOpen?: boolean) => {
    const next =
      nextOpen ?? !expanded.includes(id)
    const value = next
      ? Array.from(new Set([...expanded, id]))
      : expanded.filter((item) => item !== id)
    if (expandedIds === undefined) setInternalExpanded(value)
    onExpandedChange?.(value)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    const rows = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>("[data-tree-row]")
    )
    const active = document.activeElement as HTMLElement | null
    const index = active ? rows.indexOf(active) : -1

    const move = (next: number) => {
      event.preventDefault()
      const target = rows[Math.max(0, Math.min(rows.length - 1, next))]
      if (target) {
        setTabbableId(target.getAttribute("data-tree-id") ?? undefined)
        target.focus()
      }
    }

    switch (event.key) {
      case "ArrowDown":
        move(index + 1)
        break
      case "ArrowUp":
        move(index - 1)
        break
      case "Home":
        move(0)
        break
      case "End":
        move(rows.length - 1)
        break
      case "ArrowRight": {
        const id = active?.getAttribute("data-tree-id")
        if (id) {
          const item = findItem(items, id)
          if (item?.children?.length && !expanded.includes(id)) {
            event.preventDefault()
            toggle(id, true)
          }
        }
        break
      }
      case "ArrowLeft": {
        const id = active?.getAttribute("data-tree-id")
        if (id) {
          const item = findItem(items, id)
          if (item?.children?.length && expanded.includes(id)) {
            event.preventDefault()
            toggle(id, false)
          }
        }
        break
      }
      default:
        break
    }
  }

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
          onClick={() => setOpen(true)}
        >
          <PanelLeftOpen />
        </Button>
      </aside>
    )
  }

  const ctx: RowContext = {
    selected,
    tabbableId: tabbableId ?? selected ?? firstItemId(items),
    expanded,
    onSelect: select,
    onToggle: toggle,
    onFocusRow: setTabbableId,
    onAdd,
    onMore,
  }

  return (
    <aside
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
          aria-controls={listId}
          onClick={() => setOpen(false)}
        >
          <PanelLeftClose />
        </Button>
      </div>
      <div
        id={listId}
        data-slot="file-tree-list"
        className="min-h-0 flex-1 overflow-y-auto px-1 pb-3"
      >
        <ul
          role="tree"
          data-slot="tree"
          aria-label={ariaLabel}
          className="flex w-full flex-col gap-0.5"
          onKeyDown={handleKeyDown}
        >
          {items.map((item) => (
            <FileTreeRow key={item.id} item={item} depth={0} ctx={ctx} />
          ))}
        </ul>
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
