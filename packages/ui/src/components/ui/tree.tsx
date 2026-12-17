"use client"

import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/cn"
import { Button } from "@/components/ui/button"

/* -------------------------------------------------------------------------- */
/* legacy items API                                                           */
/* -------------------------------------------------------------------------- */

export type TreeItemData = {
  id: string
  label: React.ReactNode
  icon?: React.ReactNode
  href?: string
  children?: TreeItemData[]
  defaultOpen?: boolean
  actions?: React.ReactNode
  disabled?: boolean
}

export type TreeItemsProps = Omit<
  React.ComponentProps<"ul">,
  "onSelect" | "onExpandedChange"
> & {
  items: TreeItemData[]
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (item: TreeItemData) => void
  expandedIds?: string[]
  defaultExpandedIds?: string[]
  onExpandedChange?: (ids: string[]) => void
}

function collectLegacyDefaultExpanded(
  items: TreeItemData[],
  acc: string[] = []
) {
  for (const item of items) {
    if (item.defaultOpen && item.children?.length) acc.push(item.id)
    if (item.children) collectLegacyDefaultExpanded(item.children, acc)
  }
  return acc
}

function LegacyTreeRow({
  item,
  depth,
  selected,
  expanded,
  onSelect,
  onToggle,
}: {
  item: TreeItemData
  depth: number
  selected?: string
  expanded: string[]
  onSelect: (item: TreeItemData) => void
  onToggle: (id: string, open?: boolean) => void
}) {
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
                <LegacyTreeRow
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

function LegacyTree({
  items,
  selectedId,
  defaultSelectedId,
  onSelect,
  expandedIds,
  defaultExpandedIds,
  onExpandedChange,
  className,
  ...props
}: TreeItemsProps) {
  const [internalSelected, setInternalSelected] =
    React.useState(defaultSelectedId)
  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(
    () => defaultExpandedIds ?? collectLegacyDefaultExpanded(items)
  )

  const selected = selectedId ?? internalSelected
  const expanded = expandedIds ?? internalExpanded

  const select = (item: TreeItemData) => {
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

  return (
    <ul
      role="tree"
      data-slot="tree"
      data-component="tree"
      className={cn("flex w-full flex-col gap-0.5", className)}
      {...props}
    >
      {items.map((item) => (
        <LegacyTreeRow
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

/* -------------------------------------------------------------------------- */
/* compound tree                                                              */
/* -------------------------------------------------------------------------- */

type LeafInfo = { value: string; disabled?: boolean }

function findGroupChild(children: React.ReactNode): React.ReactElement | null {
  let found: React.ReactElement | null = null
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return
    if (child.type === TreeGroup) {
      found = child
      return
    }
    if (child.type === React.Fragment) {
      const nested = findGroupChild(
        (child.props as { children?: React.ReactNode }).children
      )
      if (nested) found = nested
    }
  })
  return found
}

function hasRenderableChildren(children: React.ReactNode): boolean {
  if (children === null || children === undefined || children === false)
    return false
  if (Array.isArray(children)) return children.some(hasRenderableChildren)
  if (React.isValidElement(children)) {
    if (children.type === React.Fragment) {
      return hasRenderableChildren(
        (children.props as { children?: React.ReactNode }).children
      )
    }
    return true
  }
  return Boolean(children)
}

function collectLeafInfo(
  children: React.ReactNode,
  parentDisabled = false
): LeafInfo[] {
  const leaves: LeafInfo[] = []
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return
    if (child.type === React.Fragment) {
      leaves.push(
        ...collectLeafInfo(
          (child.props as { children?: React.ReactNode }).children,
          parentDisabled
        )
      )
      return
    }
    if (child.type !== TreeItem) return
    const props = child.props as TreeItemProps
    const disabled = parentDisabled || Boolean(props.disabled)
    const group = findGroupChild(props.children)
    const groupChildren = group?.props as { children?: React.ReactNode } | undefined
    if (group && hasRenderableChildren(groupChildren?.children)) {
      leaves.push(...collectLeafInfo(groupChildren?.children, disabled))
    } else if (props.value !== undefined) {
      leaves.push({ value: String(props.value), disabled })
    }
  })
  return leaves
}

type TreeRootContextValue = {
  treeId: string
  expanded: string[]
  collapsed: string[]
  setExpandedItem: (value: string, open: boolean) => void
  expandDefault: (value: string) => void
  expandedControlled: boolean
  checkboxMode: boolean
  checked: string[]
  setItemChecked: (state: {
    value?: string
    leaves: LeafInfo[]
    folder: boolean
    checked: boolean
    indeterminate: boolean
  }) => void
  highlightId: string
  activeValue: string | null
  setActiveValue: (value: string | null) => void
  rootRef: React.RefObject<HTMLDivElement | null>
}

const TreeRootContext = React.createContext<TreeRootContextValue | null>(null)

function useTreeRoot() {
  const ctx = React.useContext(TreeRootContext)
  if (!ctx) throw new Error("Tree parts must be used inside Tree")
  return ctx
}

type TreeItemContextValue = {
  value: string
  depth: number
  open: boolean
  expandable: boolean
  disabled: boolean
  highlight: boolean
  inHighlight: boolean
  checkboxMode: boolean
  leaves: LeafInfo[]
  setOpen: (open: boolean) => void
  toggleCheck: () => void
  checked: boolean
  indeterminate: boolean
  highlightId: string
}

const TreeItemContext = React.createContext<TreeItemContextValue | null>(null)

function useTreeItem() {
  const ctx = React.useContext(TreeItemContext)
  if (!ctx) throw new Error("Tree parts must be used inside TreeItem")
  return ctx
}

const TreeDepthContext = React.createContext(0)
const TreeHighlightContext = React.createContext(false)

const itemBaseClass =
  "relative isolate outline-hidden forced-colors:outline-0 focus-visible:*:data-tree-row:relative focus-visible:*:data-tree-row:shadow-[inset_0_0_0_1px_var(--stroke-brand-focus),inset_0_0_0_2px_var(--stroke-brand-base)] forced-colors:focus-visible:*:data-tree-row:outline-2 forced-colors:focus-visible:*:data-tree-row:-outline-offset-2 forced-colors:focus-visible:*:data-tree-row:outline-[Highlight] forced-colors:focus-visible:*:data-tree-row:outline-solid"

const itemGuideClass =
  "before:pointer-events-none before:absolute before:inset-y-0 before:start-[calc(0.84375rem+(var(--tree-depth)-1)*1.25rem)] before:border-s before:border-s-(--tree-parent-guide) before:content-[''] forced-colors:before:border-s-[GrayText]"

const itemHighlightClassDepth =
  "[--tree-guide:var(--brand-a5)] before:pointer-events-none before:absolute before:inset-y-0 before:end-0 before:-z-1 before:bg-brand-a2 before:content-[''] [&:not(:has(+[data-active]))]:before:rounded-ee-4 [&:not([data-active]+*)]:before:rounded-se-4 forced-colors:before:border forced-colors:before:border-[Highlight] forced-colors:[&:has(+[data-active])]:before:border-b-0 forced-colors:[[data-active]+&]:before:border-t-0 before:start-[calc(0.84375rem+(var(--tree-depth)-1)*1.25rem)] before:border-s before:border-s-brand-a5"

const itemHighlightClassRoot =
  "[--tree-guide:var(--brand-a5)] before:pointer-events-none before:absolute before:inset-y-0 before:end-0 before:-z-1 before:bg-brand-a2 before:content-[''] before:start-0 before:border-s before:border-s-brand-a5"

const rowBaseClass =
  "group/tree-row flex min-h-8 min-w-0 touch-manipulation items-center gap-1.5 rounded-4 py-1.5 ps-[calc(0.375rem+var(--tree-depth)*1.25rem)] pe-3 text-14-regular text-text-main-base select-none not-data-disabled:hover:bg-surface-hover-base in-data-[component-item=frame-content]:not-data-disabled:hover:bg-black-a2 dark:in-data-[component-item=frame-content]:not-data-disabled:hover:bg-white-a3 data-disabled:*:opacity-50"

export interface TreeRootProps
  extends Omit<
    React.ComponentProps<"div">,
    "onSelect" | "onExpandedChange" | "defaultChecked"
  > {
  expanded?: string[]
  defaultExpanded?: string[]
  onExpandedChange?: (values: string[]) => void
  checked?: string[]
  defaultChecked?: string[]
  onCheckedChange?: (values: string[]) => void
  expandedIds?: string[]
  defaultExpandedIds?: string[]
}

function TreeRoot({
  expanded: expandedProp,
  defaultExpanded,
  onExpandedChange,
  expandedIds,
  defaultExpandedIds,
  checked: checkedProp,
  defaultChecked,
  onCheckedChange,
  className,
  children,
  ...props
}: TreeRootProps) {
  const controlledExpanded = expandedProp ?? expandedIds
  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(
    () => defaultExpanded ?? defaultExpandedIds ?? []
  )
  const [collapsed, setCollapsed] = React.useState<string[]>([])
  const expanded = controlledExpanded ?? internalExpanded

  const checkboxMode =
    checkedProp !== undefined ||
    defaultChecked !== undefined ||
    typeof onCheckedChange === "function"
  const [internalChecked, setInternalChecked] = React.useState<string[]>(
    () => defaultChecked ?? []
  )
  const checked = checkedProp ?? internalChecked

  const treeId = React.useId()
  const highlightId = `${treeId}-highlight`
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const [activeValue, setActiveValue] = React.useState<string | null>(null)

  const commitExpanded = (next: string[]) => {
    if (controlledExpanded === undefined) setInternalExpanded(next)
    onExpandedChange?.(next)
  }

  const setExpandedItem = (value: string, open: boolean) => {
    const next = open
      ? Array.from(new Set([...expanded, value]))
      : expanded.filter((item) => item !== value)
    if (controlledExpanded === undefined) {
      setCollapsed((prev) =>
        open
          ? prev.filter((item) => item !== value)
          : prev.includes(value)
            ? prev
            : [...prev, value]
      )
    }
    commitExpanded(next)
  }

  const expandDefault = (value: string) => {
    if (controlledExpanded !== undefined) return
    setCollapsed((prev) => prev.filter((item) => item !== value))
    setInternalExpanded((prev) =>
      prev.includes(value) ? prev : [...prev, value]
    )
  }

  const commitChecked = (next: string[]) => {
    if (checkedProp === undefined) setInternalChecked(next)
    onCheckedChange?.(next)
  }

  const setItemChecked = ({
    value,
    leaves,
    folder,
    checked: isChecked,
  }: {
    value?: string
    leaves: LeafInfo[]
    folder: boolean
    checked: boolean
    indeterminate: boolean
  }) => {
    if (!folder) {
      if (!value) return
      const next = isChecked
        ? checked.filter((item) => item !== value)
        : Array.from(new Set([...checked, value]))
      commitChecked(next)
      return
    }
    const enabled = leaves.filter((leaf) => !leaf.disabled)
    const target = enabled.map((leaf) => leaf.value)
    if (target.length === 0) return
    const next = isChecked
      ? checked.filter((item) => !target.includes(item))
      : Array.from(new Set([...checked, ...target]))
    commitChecked(next)
  }

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const active =
      root.querySelector<HTMLElement>(
        '[data-component-item="tree-row"][data-active]'
      )?.closest<HTMLElement>('[role="treeitem"]') ??
      root.querySelector<HTMLElement>('[role="treeitem"]')
    if (active) {
      const value = active.getAttribute("data-tree-value")
      if (value) setActiveValue(value)
    }
  }, [])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const root = rootRef.current
    if (!root) return
    const items = Array.from(
      root.querySelectorAll<HTMLElement>('[role="treeitem"]')
    ).filter((el) => !el.closest("[hidden]"))
    const current =
      (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '[role="treeitem"]'
      ) ?? (document.activeElement as HTMLElement | null)?.closest<HTMLElement>(
        '[role="treeitem"]'
      )
    const index = current ? items.indexOf(current) : -1

    const focusItem = (item: HTMLElement | undefined) => {
      if (!item) return
      item.focus()
      const value = item.getAttribute("data-tree-value")
      if (value) setActiveValue(value)
    }

    const getItemProps = (item: HTMLElement) => {
      const row = item.querySelector<HTMLElement>(':scope > [data-tree-row]')
      const value = item.getAttribute("data-tree-value") ?? undefined
      const expandable = row?.hasAttribute("data-expandable") ?? false
      const open = row?.hasAttribute("data-open") ?? false
      return { row, value, expandable, open }
    }

    if (event.key === "ArrowDown") {
      event.preventDefault()
      focusItem(items[Math.min(items.length - 1, index + 1)])
      return
    }
    if (event.key === "ArrowUp") {
      event.preventDefault()
      focusItem(items[Math.max(0, index - 1)])
      return
    }
    if (event.key === "Home") {
      event.preventDefault()
      focusItem(items[0])
      return
    }
    if (event.key === "End") {
      event.preventDefault()
      focusItem(items[items.length - 1])
      return
    }
    if (event.key === "*") {
      event.preventDefault()
      const parentGroup = current?.parentElement?.closest(
        '[data-component-item="tree-group"]'
      )
      if (!parentGroup) return
      parentGroup
        .querySelectorAll<HTMLElement>(':scope > [role="treeitem"]')
        .forEach((item) => {
          const { value, expandable, open } = getItemProps(item)
          if (expandable && !open && value) setExpandedItem(value, true)
        })
      return
    }
    if (!current) return
    const { value, expandable, open } = getItemProps(current)
    const row = current.querySelector<HTMLElement>(':scope > [data-tree-row]')
    const disabled = row?.hasAttribute("data-disabled") ?? false

    if (event.key === "ArrowRight") {
      event.preventDefault()
      if (expandable && !open && value) {
        setExpandedItem(value, true)
      } else if (expandable && open) {
        const child = items.find(
          (item) =>
            item !== current &&
            item.parentElement?.closest('[role="treeitem"]') === current
        )
        focusItem(child)
      }
      return
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      if (expandable && open && value) {
        setExpandedItem(value, false)
      } else {
        const parent = current.parentElement?.closest<HTMLElement>(
          '[role="treeitem"]'
        )
        if (parent) focusItem(parent)
      }
      return
    }
    if (event.key === "Enter") {
      if (expandable && value) {
        event.preventDefault()
        setExpandedItem(value, !open)
      }
      return
    }
    if (event.key === " ") {
      event.preventDefault()
      if (checkboxMode) {
        if (disabled) return
        if (!value) return
        if (expandable) {
          const itemCtxLeaves = collectLeafInfoFromElement(current)
          const enabled = itemCtxLeaves.filter((leaf) => !leaf.disabled)
          const target = enabled.map((leaf) => leaf.value)
          const allChecked =
            target.length > 0 && target.every((leaf) => checked.includes(leaf))
          const next = allChecked
            ? checked.filter((leaf) => !target.includes(leaf))
            : Array.from(new Set([...checked, ...target]))
          commitChecked(next)
        } else {
          const next = checked.includes(value)
            ? checked.filter((leaf) => leaf !== value)
            : Array.from(new Set([...checked, value]))
          commitChecked(next)
        }
      } else if (expandable && value) {
        setExpandedItem(value, !open)
      }
    }
  }

  return (
    <TreeRootContext.Provider
      value={{
        treeId,
        expanded,
        collapsed,
        setExpandedItem,
        expandDefault,
        expandedControlled: controlledExpanded !== undefined,
        checkboxMode,
        checked,
        setItemChecked,
        highlightId,
        activeValue,
        setActiveValue,
        rootRef,
      }}
    >
      <>
        <div
          ref={rootRef}
          role="tree"
          aria-multiselectable={checkboxMode || undefined}
          data-slot="tree"
          data-component="tree"
          data-component-item="tree"
          className={cn(
            "flex min-w-0 flex-col [--tree-guide:var(--stroke-main-base)] [print-color-adjust:exact] in-data-[component-item=frame-content]:[--tree-guide:var(--stroke-main-strong)]",
            className
          )}
          onKeyDown={handleKeyDown}
          {...props}
        >
          {children}
        </div>
        <span hidden id={highlightId}>
          Highlighted
        </span>
      </>
    </TreeRootContext.Provider>
  )
}

function collectLeafInfoFromElement(item: HTMLElement): LeafInfo[] {
  const leaves: LeafInfo[] = []
  item.querySelectorAll<HTMLElement>('[role="treeitem"]').forEach((child) => {
    const row = child.querySelector<HTMLElement>(':scope > [data-tree-row]')
    if (!row) return
    if (row.hasAttribute("data-expandable")) return
    const value = child.getAttribute("data-tree-value")
    if (value) {
      leaves.push({ value, disabled: row.hasAttribute("data-disabled") })
    }
  })
  return leaves
}

export interface TreeItemProps extends Omit<React.ComponentProps<"div">, "onToggle"> {
  value?: string
  defaultExpanded?: boolean
  highlight?: boolean
  disabled?: boolean
}

function TreeItem({
  value: valueProp,
  defaultExpanded = false,
  highlight = false,
  disabled = false,
  className,
  children,
  ...props
}: TreeItemProps) {
  const root = useTreeRoot()
  const parentDepth = React.useContext(TreeDepthContext)
  const parentHighlight = React.useContext(TreeHighlightContext)
  const depth = parentDepth
  const generatedId = React.useId()
  const value = valueProp ?? generatedId
  const group = findGroupChild(children)
  const groupChildren = group?.props as { children?: React.ReactNode } | undefined
  const expandable = Boolean(
    group && hasRenderableChildren(groupChildren?.children)
  )
  const open =
    expandable &&
    (root.expanded.includes(value) ||
      (defaultExpanded &&
        !root.expandedControlled &&
        !root.collapsed.includes(value)))
  const inHighlight = parentHighlight || highlight
  const leaves = expandable
    ? collectLeafInfo(groupChildren?.children, disabled)
    : [{ value, disabled }]
  const targetLeaves = expandable
    ? leaves.filter((leaf) => !leaf.disabled).length > 0
      ? leaves.filter((leaf) => !leaf.disabled)
      : leaves
    : leaves
  const checkedCount = targetLeaves.filter((leaf) =>
    root.checked.includes(leaf.value)
  ).length
  const isChecked =
    targetLeaves.length > 0 && checkedCount === targetLeaves.length
  const isIndeterminate = checkedCount > 0 && !isChecked

  const itemCtx: TreeItemContextValue = {
    value,
    depth,
    open,
    expandable,
    disabled,
    highlight,
    inHighlight,
    checkboxMode: root.checkboxMode,
    leaves,
    setOpen: (next) => root.setExpandedItem(value, next),
    toggleCheck: () =>
      root.setItemChecked({
        value,
        leaves,
        folder: expandable,
        checked: isChecked,
        indeterminate: isIndeterminate,
      }),
    checked: isChecked,
    indeterminate: isIndeterminate,
    highlightId: root.highlightId,
  }

  return (
    <TreeItemContext.Provider value={itemCtx}>
      <div
        role="treeitem"
        id={props.id ?? value}
        data-slot="tree-item"
        data-component-item="tree-item"
        data-depth={depth}
        data-tree-id={root.treeId}
        data-tree-value={value}
        aria-level={depth + 1}
        aria-expanded={expandable ? open : undefined}
        aria-checked={
          root.checkboxMode ? (isIndeterminate ? "mixed" : isChecked) : undefined
        }
        aria-disabled={disabled || undefined}
        aria-describedby={inHighlight ? root.highlightId : undefined}
        data-active={highlight ? "" : undefined}
        tabIndex={root.activeValue === value ? 0 : -1}
        style={{ "--tree-depth": depth } as React.CSSProperties}
        onFocus={() => root.setActiveValue(value)}
        className={cn(
          itemBaseClass,
          highlight
            ? depth > 0
              ? itemHighlightClassDepth
              : itemHighlightClassRoot
            : depth > 0
              ? itemGuideClass
              : null,
          className
        )}
        {...props}
      >
        {children}
      </div>
    </TreeItemContext.Provider>
  )
}

export interface TreeRowProps extends React.ComponentProps<"div"> {}

function TreeRow({ className, children, onClick, ...props }: TreeRowProps) {
  const item = useTreeItem()
  const root = useTreeRoot()
  return (
    <div
      data-slot="tree-row"
      data-component-item="tree-row"
      data-depth={item.depth}
      data-tree-row=""
      data-expandable={item.expandable ? "" : undefined}
      data-open={item.open ? "" : undefined}
      data-checked={item.checkboxMode && item.checked ? "" : undefined}
      data-indeterminate={
        item.checkboxMode && item.indeterminate ? "" : undefined
      }
      data-disabled={item.disabled ? "" : undefined}
      data-active={item.highlight ? "" : undefined}
      className={cn(
        rowBaseClass,
        item.expandable && "cursor-interactive",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        const itemEl = event.currentTarget.closest<HTMLElement>(
          '[role="treeitem"]'
        )
        itemEl?.focus()
        if (!item.disabled && item.expandable) item.setOpen(!item.open)
      }}
      {...props}
    >
      {children}
    </div>
  )
}

export interface TreeGroupProps extends React.ComponentProps<"div"> {}

function TreeGroup({ className, children, ...props }: TreeGroupProps) {
  const item = useTreeItem()
  const root = useTreeRoot()
  if (!item.checkboxMode && !item.open) return null
  return (
    <TreeDepthContext.Provider value={item.depth + 1}>
      <TreeHighlightContext.Provider value={item.inHighlight}>
        <div
          role="group"
          data-slot="tree-group"
          data-component-item="tree-group"
          hidden={!item.open || undefined}
          className={cn(
            "flex flex-col [--tree-parent-guide:var(--tree-guide)] [[hidden]]:hidden",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </TreeHighlightContext.Provider>
    </TreeDepthContext.Provider>
  )
}

export interface TreeLabelProps extends React.ComponentProps<"span"> {}

function TreeLabel({ className, children, title, ...props }: TreeLabelProps) {
  const textTitle =
    title ??
    (typeof children === "string" || typeof children === "number"
      ? String(children)
      : undefined)
  return (
    <span
      data-slot="tree-label"
      data-component-item="tree-label"
      data-tree-label=""
      dir="auto"
      title={textTitle}
      className={cn(
        "min-w-0 flex-1 truncate ltr:text-left rtl:text-right",
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

const iconClass =
  "flex size-4 shrink-0 items-center justify-center text-icon-main-base select-none [&_svg]:size-4 [&_svg]:shrink-0"

function TreeIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="tree-icon"
      data-component-item="tree-icon"
      className={cn(iconClass, className)}
      {...props}
    />
  )
}

function TreeFileIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="tree-file-icon"
      data-component-item="tree-file-icon"
      className={cn(iconClass, className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="16"
        viewBox="0 0 16 16"
        width="16"
      >
        <g stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5">
          <path d="M3.16667 13.5V2.5C3.16667 2.13181 3.46514 1.83333 3.83333 1.83333H12.1667C12.5349 1.83333 12.8333 2.13181 12.8333 2.5V10.3981V10.6429C12.8333 11.1512 12.6679 11.6457 12.3619 12.0524C11.3603 13.3834 9.78839 14.1667 8.11905 14.1667H4H3.83333C3.46514 14.1667 3.16667 13.8682 3.16667 13.5Z" />
          <path d="M12.8333 10.3981C12.8333 12.1111 10.4271 12.1111 9.39583 11.4259L8.65947 12.1598C7.37016 13.4448 5.82336 14.1667 4 14.1667" />
        </g>
      </svg>
    </span>
  )
}

function TreeFolderIcon({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="tree-folder-icon"
      data-component-item="tree-folder-icon"
      className={cn(iconClass, className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        className="group-data-open/tree-row:hidden print:hidden"
        fill="none"
        height="16"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          d="M1.83333 12.1667V3.16667C1.83333 2.79848 2.13181 2.5 2.5 2.5H6.30988C6.53278 2.5 6.74093 2.6114 6.86458 2.79687L7.80209 4.20313C7.92573 4.3886 8.13389 4.5 8.35679 4.5H13.5C13.8682 4.5 14.1667 4.79848 14.1667 5.16667V12.1667C14.1667 12.5349 13.8682 12.8333 13.5 12.8333H2.5C2.13181 12.8333 1.83333 12.5349 1.83333 12.1667Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="group-not-data-open/tree-row:hidden print:block!"
        fill="none"
        height="16"
        viewBox="0 0 16 16"
        width="16"
      >
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
          <path d="M5.19258 7.64522C5.27603 7.3615 5.53642 7.16667 5.83216 7.16667H13.5H14.2212C14.4437 7.16667 14.6038 7.38056 14.541 7.59406L13.1408 12.3548C13.0573 12.6385 12.7969 12.8333 12.5012 12.8333H3.66667L5.19258 7.64522Z" />
          <path d="M3.66667 12.8333H2.5C2.13181 12.8333 1.83333 12.5349 1.83333 12.1667V3.16667C1.83333 2.79848 2.13181 2.5 2.5 2.5H6.30988C6.53278 2.5 6.74093 2.6114 6.86458 2.79687L8 4.5H12.8333C13.2015 4.5 13.5 4.79848 13.5 5.16667V7.16667" />
          <path d="M1.83333 12.1667V7.33333" />
          <path d="M2.5 12.8333H3.16784C3.46358 12.8333 3.72397 12.6385 3.80742 12.3548L5.28431 7.33333" />
        </g>
      </svg>
    </span>
  )
}

export interface TreeChevronProps extends React.ComponentProps<"span"> {}

function TreeChevron({ className, children, ...props }: TreeChevronProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="tree-chevron"
      data-component-item="tree-chevron"
      className={cn(
        "me-0.5 flex size-4 shrink-0 items-center justify-center text-icon-main-base transition-[rotate] duration-150 ease-[cubic-bezier(0.165,0.84,0.44,1)] select-none group-not-data-expandable/tree-row:invisible group-data-open/tree-row:rotate-90 motion-reduce:transition-none rtl:rotate-180 rtl:group-data-open/tree-row:rotate-90 print:rotate-90! [&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          fill="none"
          height="16"
          viewBox="0 0 16 16"
          width="16"
        >
          <path
            d="M6 2.66666L10.8619 7.52857C11.1223 7.78892 11.1223 8.21103 10.8619 8.47138L6 13.3333"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      )}
    </span>
  )
}

export interface TreeCheckboxProps extends React.ComponentProps<"span"> {}

function TreeCheckbox({ className, ...props }: TreeCheckboxProps) {
  const item = useTreeItem()
  const root = useTreeRoot()
  return (
    <span
      aria-hidden="true"
      data-slot="tree-checkbox"
      data-component-item="tree-checkbox"
      className={cn(
        "me-0.5 flex size-4 shrink-0 items-center justify-center",
        className
      )}
      onClick={(event) => {
        event.stopPropagation()
        if (item.disabled) return
        item.toggleCheck()
        const itemEl = event.currentTarget.closest<HTMLElement>(
          '[role="treeitem"]'
        )
        itemEl?.focus()
        root.setActiveValue(item.value)
      }}
      {...props}
    >
      <span
        data-slot="tree-checkbox-box"
        data-component-item="tree-checkbox-box"
        data-checked={item.checked ? "" : undefined}
        data-indeterminate={item.indeterminate ? "" : undefined}
        data-disabled={item.disabled ? "" : undefined}
        className="relative flex size-3.75 shrink-0 cursor-interactive touch-manipulation items-center justify-center rounded-check bg-surface-main-surface-1 p-px text-text-main-on-brand shadow-weak transition-colors duration-150 ease-out [print-color-adjust:exact] after:absolute after:-inset-1.25 after:content-[''] motion-reduce:transition-none forced-colors:border forced-colors:border-[CanvasText] not-data-disabled:hover:bg-hover-base-strong-surface-main-surface-1 group-data-checked/tree-row:bg-surface-brand-base group-data-checked/tree-row:shadow-weak-brand group-data-indeterminate/tree-row:bg-surface-brand-base group-data-indeterminate/tree-row:shadow-weak-brand forced-colors:text-[HighlightText] forced-colors:group-data-checked/tree-row:bg-[Highlight] forced-colors:group-data-indeterminate/tree-row:bg-[Highlight] not-data-disabled:group-data-checked/tree-row:hover:bg-hover-inverse-surface-brand-base not-data-disabled:group-data-indeterminate/tree-row:hover:bg-hover-inverse-surface-brand-base forced-colors:not-data-disabled:group-data-checked/tree-row:hover:bg-[Highlight] forced-colors:not-data-disabled:group-data-indeterminate/tree-row:hover:bg-[Highlight] data-disabled:cursor-not-allowed"
      >
        {item.checked ? (
          <svg
            aria-hidden="true"
            fill="none"
            height="14"
            viewBox="0 0 13 14"
            width="13"
            className="shrink-0"
          >
            <path
              d="M2.70831 8.09367L4.98331 10.4999L10.2916 4.08325"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        ) : item.indeterminate ? (
          <svg
            aria-hidden="true"
            fill="none"
            height="16"
            viewBox="0 0 16 16"
            width="16"
            className="size-4 shrink-0"
          >
            <path
              d="M4.5 8H11.5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.5"
            />
          </svg>
        ) : null}
      </span>
    </span>
  )
}

export interface TreeEndProps extends React.ComponentProps<"span"> {}

function TreeEnd({ className, ...props }: TreeEndProps) {
  return (
    <span
      data-slot="tree-end"
      data-component-item="tree-end"
      className={cn(
        "ms-auto shrink-0 ps-1.5 text-14-regular text-text-main-weak tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export interface TreeHighlightDescriptionProps {
  children?: React.ReactNode
}

function TreeHighlightDescription(_props: TreeHighlightDescriptionProps) {
  return null
}

export type TreeProps = TreeRootProps | TreeItemsProps

function Tree(props: TreeProps) {
  if ("items" in props && Array.isArray(props.items)) {
    return <LegacyTree {...(props as TreeItemsProps)} />
  }
  return <TreeRoot {...(props as TreeRootProps)} />
}

export type TreeItem = TreeItemData

const TreeNamespace = Object.assign(Tree, {
  Root: TreeRoot,
  Checkbox: TreeCheckbox,
  Chevron: TreeChevron,
  End: TreeEnd,
  FileIcon: TreeFileIcon,
  FolderIcon: TreeFolderIcon,
  Group: TreeGroup,
  Item: TreeItem,
  Label: TreeLabel,
  Row: TreeRow,
})

export {
  TreeNamespace as Tree,
  TreeCheckbox,
  TreeChevron,
  TreeEnd,
  TreeFileIcon,
  TreeFolderIcon,
  TreeGroup,
  TreeHighlightDescription,
  TreeIcon,
  TreeItem,
  TreeLabel,
  TreeRoot,
  TreeRow,
}
