"use client"

import { useMemo, useState } from "react"
import {
  CommandBackdrop,
  CommandCollection,
  CommandContent,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandHighlight,
  CommandInput,
  CommandItemPath,
  CommandItemText,
  CommandLinkItem,
  CommandList,
  CommandPopup,
  CommandPortal,
  CommandRoot,
  CommandTitle,
  CommandViewport,
} from "@minthe-ui/ui/command"
import type { SearchEntry } from "@/content/search-index"

const GROUP_LIMIT = 8

function substringScore(text: string, token: string) {
  const index = text.indexOf(token)
  if (index === -1) return 0
  const atStart = index === 0
  const atWordStart = index === 0 || /[\s/_-]/.test(text[index - 1] ?? "")
  return 100 - Math.min(index, 50) + (atStart ? 40 : atWordStart ? 20 : 0)
}

function subsequenceScore(text: string, token: string) {
  let index = 0
  let score = 0
  let previous = -2
  for (const char of token) {
    const found = text.indexOf(char, index)
    if (found === -1) return 0
    const atWordStart =
      found === 0 || /[\s/_-]/.test(text[found - 1] ?? "")
    score += 6 + (found === previous + 1 ? 4 : 0) + (atWordStart ? 3 : 0)
    previous = found
    index = found + 1
  }
  return score
}

function tokenScore(text: string, token: string) {
  return Math.max(
    substringScore(text, token),
    subsequenceScore(text, token) / 4
  )
}

function scoreEntry(entry: SearchEntry, tokens: string[]) {
  const title = entry.title.toLowerCase()
  const page = entry.pageTitle.toLowerCase()
  const context = [
    entry.group,
    entry.pageTitle,
    entry.description,
    entry.keywords ?? "",
  ]
    .join(" ")
    .toLowerCase()

  let total = 0
  for (const token of tokens) {
    const titleScore = tokenScore(title, token)
    const pageScore = tokenScore(page, token) * 0.6
    const contextScore = tokenScore(context, token) * 0.35
    const best = Math.max(titleScore, pageScore, contextScore)
    if (best <= 0) return 0
    total += best
  }
  return total
}

function buildGroups(entries: SearchEntry[], query: string) {
  const pages = entries.filter((entry) => entry.kind === "page")
  const trimmed = query.trim().toLowerCase()
  if (!trimmed) return [{ value: "Pages", items: pages }]

  const tokens = trimmed.split(/\s+/).filter(Boolean)
  const collect = (kind: SearchEntry["kind"]) =>
    entries
      .filter((entry) => entry.kind === kind)
      .map((entry) => ({ entry, score: scoreEntry(entry, tokens) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, GROUP_LIMIT)
      .map(({ entry }) => entry)

  return [
    { value: "Pages", items: collect("page") },
    { value: "Sections", items: collect("section") },
    { value: "Props", items: collect("prop") },
  ].filter((group) => group.items.length > 0)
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
  const [query, setQuery] = useState("")
  const groups = useMemo(() => buildGroups(entries, query), [entries, query])

  return (
    <CommandDialog
      open={open}
      onOpenChange={(next) => onOpenChange(next)}
      onOpenChangeComplete={(next) => {
        if (!next) setQuery("")
      }}
    >
      <CommandPortal>
        <CommandBackdrop />
        <CommandViewport>
          <CommandPopup>
            <CommandTitle>Search the docs</CommandTitle>
            <CommandRoot
              key={open ? "open" : "closed"}
              items={groups}
              onValueChange={(next) => setQuery(next)}
              filter={() => true}
            >
              <CommandInput
                aria-label="Search the docs"
                placeholder="Search components, sections, and props"
              />
              <CommandContent>
                <CommandEmpty />
                <CommandList>
                  {(group: { value: string; items: SearchEntry[] }) => (
                    <CommandGroup key={group.value} items={group.items}>
                      <CommandGroupLabel>{group.value}</CommandGroupLabel>
                      <CommandCollection>
                        {(entry: SearchEntry) => (
                          <CommandLinkItem
                            key={entry.id}
                            value={entry}
                            href={entry.href}
                            className="cursor-pointer"
                          >
                            <CommandItemText>
                              <CommandHighlight
                                text={entry.title}
                                query={query}
                              />
                            </CommandItemText>
                            <CommandItemPath
                              segments={
                                entry.kind === "page"
                                  ? [entry.group]
                                  : [entry.group, entry.pageTitle]
                              }
                            />
                          </CommandLinkItem>
                        )}
                      </CommandCollection>
                    </CommandGroup>
                  )}
                </CommandList>
              </CommandContent>
              <CommandFooter />
            </CommandRoot>
          </CommandPopup>
        </CommandViewport>
      </CommandPortal>
    </CommandDialog>
  )
}
