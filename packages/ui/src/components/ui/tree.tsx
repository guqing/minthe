"use client"

import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/cn"
import { Button } from "@/components/ui/button"

export type TreeItem = {
  id: string
  label: React.ReactNode
  icon?: React.ReactNode
  href?: string
  children?: TreeItem[]
  defaultOpen?: boolean
  actions?: React.ReactNode
  disabled?: boolean
}

export type TreeProps = Omit<React.ComponentProps<"ul">, "onSelect"> & {
  items: TreeItem[]
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (item: TreeItem) => void
  expandedIds?: string[]
  defaultExpandedIds?: string[]
  onExpandedChange?: (ids: string[]) => void
}

type TreeRowProps = {
  item: TreeItem
  depth: number
  selected?: string
  expanded: string[]
  onSelect: (item: TreeItem) => void
  onToggle: (id: string, open?: boolean) => void
}

function collectDefaultExpanded(items: TreeItem[], acc: string[] = []) {
  for (const item of items) {
    if (item.defaultOpen && item.children?.length) acc.push(item.id)
    if (item.children) collectDefaultExpanded(item.children, acc)
  }
  return acc
}

function TreeRow({
  item,
  depth,
  selected,
  expanded,
  onSelect,
  onToggle,
}: TreeRowProps) {
  const hasChildren = Boolean(item.children?.length)
  const isSelected = selected === item.id
  const isExpanded = expanded.includes(item.id)
  const indent = { paddingLeft: depth * 16 + 6 }

  const rowClassName = cn(
    "group/row h-8 w-full justify-start gap-1.5 rounded-sm px-1.5 text-body font-normal text-muted-foreground",
    "hover:bg-accent hover:text-foreground",
    isSelected && "bg-accent text-foreground"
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
      {item.icon ? (
        <span className="shrink-0 text-icon [&_svg]:size-4">{item.icon}</span>
      ) : null}
      <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
      {item.actions ? (
        <span
          className="flex shrink-0 items-center opacity-0 group-hover/row:opacity-100 focus-within:opacity-100"
          onClick={(event) => event.stopPropagation()}
        >
          {item.actions}
        </span>
      ) : null}
    </>
  )

  if (hasChildren) {
    return (
      <li
        role="treeitem"
        aria-selected={isSelected}
        aria-expanded={isExpanded}
        aria-disabled={item.disabled || undefined}
      >
        <CollapsiblePrimitive.Root
          open={isExpanded}
          onOpenChange={(open) => onToggle(item.id, open)}
          disabled={item.disabled}
        >
          <CollapsiblePrimitive.Trigger
            data-tree-row
            data-tree-id={item.id}
            tabIndex={isSelected ? 0 : -1}
            style={indent}
            className={rowClassName}
            render={<Button variant="ghost" size="small" />}
            onClick={() => onSelect(item)}
          >
            {content}
          </CollapsiblePrimitive.Trigger>
          <CollapsiblePrimitive.Panel>
            <ul role="group" className="flex flex-col gap-0.5">
              {item.children?.map((child) => (
                <TreeRow
                  key={child.id}
                  item={child}
                  depth={depth + 1}
                  selected={selected}
                  expanded={expanded}
                  onSelect={onSelect}
                  onToggle={onToggle}
                />
              ))}
            </ul>
          </CollapsiblePrimitive.Panel>
        </CollapsiblePrimitive.Root>
      </li>
    )
  }

  return (
    <li
      role="treeitem"
      aria-selected={isSelected}
      aria-disabled={item.disabled || undefined}
    >
      <Button
        variant="ghost"
        size="small"
        data-tree-row
        data-tree-id={item.id}
        tabIndex={isSelected ? 0 : -1}
        style={indent}
        className={rowClassName}
        onClick={() => onSelect(item)}
        disabled={item.disabled}
        {...(item.href
          ? { render: <a href={item.href} />, nativeButton: false }
          : {})}
      >
        {content}
      </Button>
    </li>
  )
}

function Tree({
  items,
  selectedId,
  defaultSelectedId,
  onSelect,
  expandedIds,
  defaultExpandedIds,
  onExpandedChange,
  className,
  ...props
}: TreeProps) {
  const [internalSelected, setInternalSelected] =
    React.useState(defaultSelectedId)
  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(
    () => defaultExpandedIds ?? collectDefaultExpanded(items)
  )

  const selected = selectedId ?? internalSelected
  const expanded = expandedIds ?? internalExpanded

  const select = (item: TreeItem) => {
    if (item.disabled) return
    if (selectedId === undefined) setInternalSelected(item.id)
    onSelect?.(item)
  }

  const toggle = (id: string, open?: boolean) => {
    const next = open ?? !expanded.includes(id)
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
      rows[Math.max(0, Math.min(rows.length - 1, next))]?.focus()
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
          event.preventDefault()
          toggle(id, true)
        }
        break
      }
      case "ArrowLeft": {
        const id = active?.getAttribute("data-tree-id")
        if (id) {
          event.preventDefault()
          toggle(id, false)
        }
        break
      }
      default:
        break
    }
  }

  return (
    <ul
      role="tree"
      data-slot="tree"
      className={cn("flex w-full flex-col gap-0.5", className)}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {items.map((item) => (
        <TreeRow
          key={item.id}
          item={item}
          depth={0}
          selected={selected}
          expanded={expanded}
          onSelect={select}
          onToggle={toggle}
        />
      ))}
    </ul>
  )
}

export { Tree }
