"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, Search } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@minthe/ui/dialog"
import { Kbd, KbdGroup } from "@minthe/ui/kbd"
import { ThemeToggle } from "@/components/theme-toggle"
import { NavList } from "@/components/nav-list"
import { SearchDialog } from "@/components/search-dialog"
import type { NavGroup } from "@/content/docs-nav"
import type { SearchEntry } from "@/content/search-index"

export function SiteHeader({
  navGroups,
  searchEntries,
}: {
  navGroups: NavGroup[]
  searchEntries: SearchEntry[]
}) {
  const [navOpen, setNavOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 h-14 w-full border-b border-border bg-background">
        <div className="mx-auto flex h-14 max-w-[1920px] items-center justify-between gap-2 px-4">
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="small"
              shape="square"
              className="min-[1022px]:hidden"
              aria-label="Open navigation"
              onClick={() => setNavOpen(true)}
            >
              <Menu />
            </Button>
            <Link
              href="/docs"
              className="flex items-center gap-2 rounded-md outline-none focus-visible:shadow-focus-ring"
            >
              <span
                aria-hidden="true"
                className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground"
              >
                <span className="size-2 rounded-full bg-brand" />
              </span>
              <span className="text-label text-foreground">Minthe</span>
            </Link>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label="Search ⌘K"
              onClick={() => setSearchOpen(true)}
              className="flex h-8 w-9 items-center justify-center rounded-md border border-input bg-surface-raised text-body text-muted-foreground shadow-weak outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:shadow-focus-ring sm:w-[200px] sm:justify-between sm:px-2.5"
            >
              <span className="flex items-center gap-2">
                <Search aria-hidden="true" className="size-4" />
                <span className="hidden sm:inline">Search</span>
              </span>
              <KbdGroup className="hidden sm:flex" aria-hidden="true">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <Dialog open={navOpen} onOpenChange={setNavOpen}>
        <DialogContent className="max-w-sm gap-0 p-0">
          <DialogHeader className="border-b border-border p-4 pr-10">
            <DialogTitle>Minthe documentation</DialogTitle>
            <DialogDescription>Browse all pages and components.</DialogDescription>
          </DialogHeader>
          <div className="max-h-[calc(100dvh-10rem)] overflow-y-auto p-3">
            <NavList groups={navGroups} onNavigate={() => setNavOpen(false)} />
          </div>
        </DialogContent>
      </Dialog>

      <SearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        entries={searchEntries}
      />
    </>
  )
}
