"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@minthe/ui/cn"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@minthe/ui/dialog"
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

const kbdClass =
  "inline-block h-[1.5385em] min-w-[1.5385em] rounded-kbd border border-stroke-main-weak bg-surface-main-surface-2 px-[0.3077em] text-center font-sans text-[max(0.8125rem,0.8667em)] leading-[calc(1.5385em-2px)] font-medium tracking-[-0.001em] whitespace-nowrap text-text-main-weak"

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
      setActiveIndex((index) => (flat.length ? (index + 1) % flat.length : 0))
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
      <DialogContent
        data-search-dialog=""
        showCloseButton={false}
        className="top-[10vh] w-155 translate-y-0 sm:max-w-155"
      >
        <DialogTitle className="sr-only">Search the docs</DialogTitle>
        <DialogDescription className="sr-only">
          Search pages and sections across the Minthe documentation.
        </DialogDescription>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="none"
          placeholder="Search components, sections, and props"
          aria-label="Search the docs"
          className="h-10 w-full shrink-0 rounded-(--corner-box-8-inset) border-0 bg-surface-main-surface-1 px-2.5 text-14-regular text-text-main-strong shadow-weak outline-hidden placeholder:text-text-main-weak focus:ring-0"
        />
        <div className="relative flex h-76 min-h-0 w-full shrink flex-col overflow-hidden rounded-(--corner-box-8-inset) bg-surface-main-surface-0 shadow-weak">
          <div
            tabIndex={0}
            className="min-h-0 flex-1 overflow-auto overscroll-contain p-1 outline-hidden base-ui-disable-scrollbar focus-visible:shadow-focus-ring"
          >
            {filtered.length === 0 ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-full flex-col items-center justify-center gap-0.5 px-4 py-6 text-center"
              >
                <span className="text-14-regular text-text-main-base">
                  No results for “{query}”.
                </span>
              </div>
            ) : (
              <div
                role="listbox"
                aria-label="Search results"
                className="flex flex-col"
              >
                {grouped.map((group) => (
                  <div key={group.group} role="group" className="flex flex-col">
                    <div className="flex items-center gap-2 px-1.5 py-1 text-13-regular text-text-main-weak select-none">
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
                            "flex min-h-8 w-full cursor-pointer items-center gap-2 rounded-(--corner-box-8-inset-item) p-1.5 text-left text-14-regular outline-hidden select-none",
                            active
                              ? "bg-surface-hover-base text-text-main-strong"
                              : "text-text-main-base"
                          )}
                        >
                          <span className="min-w-0 flex-1 truncate">
                            {entry.section
                              ? `${entry.pageTitle} · ${entry.title}`
                              : entry.title}
                          </span>
                          {entry.section ? (
                            <span className="shrink-0 text-13-regular text-text-main-weak">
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
        </div>
        <div className="flex h-7 items-center justify-between gap-2 px-2 text-13-regular text-text-main-weak">
          <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
            <kbd className={kbdClass}>↑</kbd>
            <kbd className={kbdClass}>↓</kbd>
            Navigate
          </span>
          <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
            <kbd className={kbdClass}>⏎</kbd>
            Select
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
