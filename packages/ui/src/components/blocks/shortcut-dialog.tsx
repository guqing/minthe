"use client"

import * as React from "react"
import { Search } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { cn } from "@/lib/cn"

export type ShortcutRow = {
  label: string
  keys: string[]
}

export type ShortcutSection = {
  id: string
  title: string
  rows: ShortcutRow[]
}

export type ShortcutDialogProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactElement
  sections?: ShortcutSection[]
  title?: string
  description?: string
  placeholder?: string
  searchLabel?: string
  emptyLabel?: string
  enableShortcut?: boolean
  className?: string
}

const defaultShortcutSections: ShortcutSection[] = [
  {
    id: "general",
    title: "General",
    rows: [
      { label: "Open search", keys: ["⌘", "K"] },
      { label: "Open assistant", keys: ["⌘", "J"] },
      { label: "Undo last page action", keys: ["⌘", "Z"] },
      { label: "Show keyboard shortcuts", keys: ["Shift", "?"] },
    ],
  },
  {
    id: "sidebar",
    title: "Sidebar",
    rows: [
      { label: "Clear selection", keys: ["Esc"] },
      { label: "Cancel drag", keys: ["Esc"] },
      { label: "Save and close configuration", keys: ["Enter"] },
    ],
  },
  {
    id: "editor",
    title: "Editor",
    rows: [
      { label: "Toggle sidebar", keys: ["⌘", "\\"] },
      { label: "Toggle visual and source", keys: ["⌘", "⇧", "S"] },
      { label: "Print page", keys: ["⌘", "P"] },
      { label: "Exit diff or version compare", keys: ["⌘", "⇧", "D"] },
      { label: "Move page", keys: ["⌘", "⇧", "P"] },
      { label: "Toggle suggestion mode", keys: ["⌘", "⇧", "E"] },
      { label: "Comment selection", keys: ["⌘", "⇧", "M"] },
      { label: "Apply docs.json changes", keys: ["⌘", "S"] },
      { label: "Find in source", keys: ["⌘", "F"] },
      { label: "Format source", keys: ["⌘", "S"] },
      { label: "Show details at cursor", keys: ["⌘", "."] },
      { label: "Go to definition", keys: ["F12"] },
      { label: "Collapse all", keys: ["⌘", "⌥", "⇧", "["] },
      { label: "Expand all", keys: ["⌘", "⌥", "⇧", "]"] },
      { label: "Undo", keys: ["⌘", "Z"] },
      { label: "Redo", keys: ["⌘", "⇧", "Z"] },
    ],
  },
  {
    id: "formatting",
    title: "Formatting",
    rows: [
      { label: "Bold", keys: ["⌘", "B"] },
      { label: "Italic", keys: ["⌘", "I"] },
      { label: "Underline", keys: ["⌘", "U"] },
      { label: "Strikethrough", keys: ["⌘", "⇧", "X"] },
      { label: "Inline code", keys: ["⌘", "E"] },
      { label: "Superscript", keys: ["⌘", "."] },
      { label: "Subscript", keys: ["⌘", ","] },
      { label: "Turn text into a link", keys: ["⌘", "K"] },
      { label: "Ordered list", keys: ["⌘", "⇧", "7"] },
      { label: "Unordered list", keys: ["⌘", "⇧", "8"] },
      { label: "Task list", keys: ["⌘", "⇧", "9"] },
      { label: "Toggle collapsible group", keys: ["⌘", "G"] },
    ],
  },
]

function ShortcutDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger,
  sections = defaultShortcutSections,
  title = "Keyboard shortcuts",
  description = "Search shortcuts by name or key combination.",
  placeholder = "Search shortcuts",
  searchLabel = "Search shortcuts",
  emptyLabel = "No shortcuts found",
  enableShortcut = true,
  className,
}: ShortcutDialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen
  const [query, setQuery] = React.useState("")
  const searchRef = React.useRef<HTMLDivElement>(null)

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) setInternalOpen(next)
      onOpenChange?.(next)
    },
    [open, onOpenChange]
  )

  React.useEffect(() => {
    if (!enableShortcut) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key !== "?") return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest("input, textarea, select"))
      ) {
        return
      }
      event.preventDefault()
      setOpen(true)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [enableShortcut, setOpen])

  React.useEffect(() => {
    if (!isOpen) setQuery("")
  }, [isOpen])

  React.useEffect(() => {
    if (!isOpen) return
    searchRef.current?.querySelector<HTMLInputElement>("input")?.focus()
  }, [isOpen])

  const needle = query.trim().toLowerCase()
  const visibleSections = React.useMemo(
    () =>
      sections
        .map((section) => {
          const sectionMatches = section.title.toLowerCase().includes(needle)
          const rows = needle && !sectionMatches
            ? section.rows.filter((row) =>
                `${row.label} ${row.keys.join(" ")}`
                  .toLowerCase()
                  .includes(needle)
              )
            : section.rows
          return { ...section, rows }
        })
        .filter((section) => section.rows.length > 0),
    [sections, needle]
  )

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger ? <DialogTrigger render={trigger} /> : null}
      <DialogContent
        className={cn(
          "grid-rows-[auto_auto_minmax(0,1fr)] max-h-[min(680px,calc(100dvh-2rem))] gap-0 overflow-hidden p-0 sm:max-w-xl",
          className
        )}
      >
        <DialogHeader className="gap-1 border-b border-border px-5 pt-4 pr-12 pb-3">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="border-b border-border px-5 py-3">
          <div ref={searchRef} className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-icon"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={placeholder}
              aria-label={searchLabel}
              className="pl-8"
            />
          </div>
        </div>
        <div
          data-slot="shortcut-list"
          className="min-h-0 overflow-y-auto px-5 pb-4"
        >
          {visibleSections.length === 0 ? (
            <p className="py-10 text-center text-body text-muted-foreground">
              {emptyLabel}
            </p>
          ) : (
            visibleSections.map((section) => (
              <section
                key={section.id}
                aria-labelledby={`shortcut-section-${section.id}`}
                className="flex flex-col pt-2"
              >
                <h3
                  id={`shortcut-section-${section.id}`}
                  className="flex h-8 items-center text-meta text-muted-foreground"
                >
                  {section.title}
                </h3>
                <ul className="flex flex-col">
                  {section.rows.map((row) => (
                    <li
                      key={row.label}
                      data-slot="shortcut-row"
                      className="flex min-h-8 items-center justify-between gap-4 py-1 text-body"
                    >
                      <span className="min-w-0 text-muted-foreground">
                        {row.label}
                      </span>
                      <KbdGroup className="shrink-0 text-muted-foreground">
                        {row.keys.map((key, index) => (
                          <Kbd key={`${row.label}-${key}-${index}`}>{key}</Kbd>
                        ))}
                      </KbdGroup>
                    </li>
                  ))}
                </ul>
              </section>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export { ShortcutDialog, defaultShortcutSections }
