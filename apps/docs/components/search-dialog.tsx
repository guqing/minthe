"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { cn } from "@minthe/ui/cn"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@minthe/ui/dialog"
import { Input } from "@minthe/ui/input"
import { Kbd } from "@minthe/ui/kbd"
import type { SearchEntry } from "@/content/search-index"

function matches(entry: SearchEntry, query: string) {
  if (!query) return true
  const haystack = [
    entry.title,
    entry.pageTitle,
    entry.group,
    entry.description,
    entry.section ?? "",
    entry.href,
    entry.keywords ?? "",
  ]
    .join(" ")
    .toLowerCase()
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token))
}

export function SearchDialog({
  open,
  onOpenChange,
  entries,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  entries: SearchEntry[]
}) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(
    () => entries.filter((entry) => matches(entry, query)),
    [entries, query]
  )

  const grouped = useMemo(() => {
    const groups = new Map<string, SearchEntry[]>()
    for (const entry of filtered) {
      const list = groups.get(entry.group) ?? []
      list.push(entry)
      groups.set(entry.group, list)
    }
    return [...groups.entries()].map(([group, items]) => ({ group, items }))
  }, [filtered])

  const flat = useMemo(
    () => grouped.flatMap((group) => group.items),
    [grouped]
  )
  const activeEntry = flat[activeIndex]

  useEffect(() => {
    if (!open) return
    setQuery("")
    setActiveIndex(0)
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open || !activeEntry) return
    const node = document.getElementById(`search-result-${activeEntry.id}`)
    node?.scrollIntoView({ block: "nearest" })
  }, [activeEntry, open])

  function navigate(entry: SearchEntry | undefined) {
    if (!entry) return
    onOpenChange(false)
    router.push(entry.href)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((index) =>
        flat.length ? (index + 1) % flat.length : 0
      )
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((index) =>
        flat.length ? (index - 1 + flat.length) % flat.length : 0
      )
    } else if (event.key === "Enter") {
      event.preventDefault()
      navigate(flat[activeIndex])
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl gap-0 p-0">
        <DialogTitle className="sr-only">Search documentation</DialogTitle>
        <DialogDescription className="sr-only">
          Search pages and sections across the Minthe documentation.
        </DialogDescription>
        <div className="relative p-3">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-6 size-4 -translate-y-1/2 text-icon"
          />
          <Input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search pages and sections..."
            aria-label="Search documentation"
            className="pl-8 pr-10"
          />
        </div>
        <div
          aria-live="polite"
          className="max-h-[min(60vh,28rem)] overflow-y-auto border-t border-border p-2"
        >
          {filtered.length === 0 ? (
            <p className="px-2 py-6 text-center text-body text-muted-foreground">
              No results for “{query}”.
            </p>
          ) : (
            <div role="listbox" aria-label="Search results" className="flex flex-col gap-2">
              {grouped.map((group) => (
                <div key={group.group} className="flex flex-col gap-0.5">
                  <div className="px-2 py-1 text-meta-sm text-muted-foreground">
                    {group.group}
                  </div>
                  {group.items.map((entry) => {
                    const index = flat.indexOf(entry)
                    const active = index === activeIndex
                    return (
                      <button
                        key={entry.id}
                        id={`search-result-${entry.id}`}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => navigate(entry)}
                        className={cn(
                          "flex h-8 w-full items-center gap-2 rounded-sm px-2 text-left text-body outline-none transition-colors",
                          active
                            ? "bg-accent text-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        <span className="min-w-0 flex-1 truncate">
                          {entry.section
                            ? `${entry.pageTitle} · ${entry.title}`
                            : entry.title}
                        </span>
                        {entry.section ? (
                          <span className="shrink-0 text-meta-sm text-muted-foreground">
                            Section
                          </span>
                        ) : null}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-2 text-meta-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            navigate
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd>↵</Kbd>
            open
            <Kbd>esc</Kbd>
            close
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
