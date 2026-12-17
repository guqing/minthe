"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@minthe/ui/dialog"
import { ThemeToggle } from "@/components/theme-toggle"
import { NavList } from "@/components/nav-list"
import { SearchDialog } from "@/components/search-dialog"
import type { NavGroup } from "@/content/docs-nav"
import type { SearchEntry } from "@/content/search-index"

const iconButtonClass =
  "relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-6 py-1 text-14-bold whitespace-nowrap text-text-main-base outline-hidden select-none hover:bg-surface-hover-base focus-visible:shadow-weak-focus [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-base"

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
      <header className="sticky top-0 z-20 bg-surface-main-surface-0 shadow-[inset_0_calc(-1*var(--hairline))_0_var(--stroke-main-base)] print:hidden forced-colors:border-b">
        <div className="mx-auto flex h-14 max-w-480 items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-3">
            <div className="min-[1022px]:hidden">
              <button
                type="button"
                data-component-item="button"
                data-variant="ghost"
                aria-expanded={navOpen}
                aria-haspopup="dialog"
                aria-label="Open navigation"
                className={iconButtonClass}
                onClick={() => setNavOpen(true)}
              >
                <svg
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="size-4"
                >
                  <path
                    d="M3 7H21M3 17H21"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            </div>
            <div className="select-none" data-logo-mark="">
              <Link
                aria-label="Minthe"
                href="/docs"
                className="relative flex size-8 items-center justify-center rounded-6 before:absolute before:-inset-x-2 before:-inset-y-3 focus-visible:shadow-focus-ring focus-visible:outline-hidden"
              >
                <svg
                  aria-hidden="true"
                  fill="none"
                  height="20"
                  viewBox="0 0 16 16"
                  width="20"
                >
                  <path
                    d="M16 5.914V0.956C16 0.424 15.568 0 15.044 0H10.088C9.31 0 8.539 0.154 7.822 0.447C7.106 0.748 6.45 1.18 5.903 1.735L5.865 1.773C5.14 2.506 4.624 3.416 4.362 4.418C4.832 4.295 5.317 4.233 5.803 4.226C7.098 4.21 8.37 4.626 9.402 5.405C10.335 6.099 11.044 7.055 11.429 8.158C11.83 9.276 11.876 10.494 11.576 11.643C12.57 11.381 13.487 10.864 14.219 10.14L14.258 10.101C14.805 9.554 15.244 8.898 15.545 8.181C15.846 7.464 15.992 6.693 15.992 5.914H16Z"
                    fill="var(--text-main-base)"
                  />
                  <path
                    d="M4.215 5.831C4.222 4.31 4.829 2.85 5.896 1.76L1.773 5.885C1.758 5.9 1.742 5.908 1.727 5.923C0.721 6.922 0.114 8.258 0.015 9.672C-0.078 10.993 0.268 12.299 1.005 13.39C1.075 13.494 1.266 13.528 1.374 13.428L3.9 10.908C4.691 10.117 4.936 8.942 4.56 7.89C4.322 7.237 4.207 6.538 4.215 5.831Z"
                    fill="var(--text-main-strong)"
                  />
                  <path
                    d="M14.233 10.101C13.442 10.877 12.451 11.415 11.377 11.653C10.294 11.891 9.173 11.822 8.129 11.453C8.121 11.453 8.113 11.453 8.113 11.453C7.061 11.077 5.887 11.323 5.096 12.106L2.57 14.626C2.462 14.733 2.478 14.91 2.608 14.995C3.698 15.724 5.004 16.078 6.324 15.986C7.737 15.886 9.065 15.279 10.071 14.273L10.11 14.234L14.233 10.109V10.101Z"
                    fill="var(--text-main-strong)"
                  />
                </svg>
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-expanded={searchOpen}
              aria-haspopup="dialog"
              aria-keyshortcuts="Meta+K Control+K"
              onClick={() => setSearchOpen(true)}
              className="flex h-7 items-center justify-center rounded-6 text-icon-main-base outline-hidden focus-visible:shadow-focus-ring max-md:w-7 max-md:hover:bg-surface-hover-base md:w-50 md:justify-start md:bg-surface-main-surface-1 md:ps-2 md:pe-1.5 md:text-14-regular md:text-text-main-weak md:shadow-weak md:focus-visible:shadow-weak-focus forced-colors:md:border"
            >
              <span className="size-4 md:hidden">
                <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M11 18C14.87 18 18 14.87 18 11C18 7.13 14.87 4 11 4C7.13 4 4 7.13 4 11C4 14.87 7.13 18 11 18ZM20 20L16.05 16.05"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              <span className="flex-1 text-start max-md:sr-only max-md:select-none">
                Search
              </span>
              <span aria-hidden="true" className="max-md:hidden">
                <kbd
                  className="inline-block h-[1.5385em] min-w-[1.5385em] cursor-text rounded-kbd border border-(--kbd-stroke,var(--stroke-main-weak)) bg-(--kbd-bg,var(--surface-main-surface-2)) px-[0.3077em] text-center font-sans text-[max(0.8125rem,0.8667em)] leading-[calc(1.5385em-2px)] font-medium tracking-[-0.001em] whitespace-nowrap text-(--kbd-text,var(--text-main-weak)) [print-color-adjust:exact] [&_[data-symbol]~[data-symbol]]:ms-[0.3077em] [&>span+span]:ms-[0.2308em] [&>span>svg]:size-auto [&>span>svg]:overflow-visible [&>span>svg]:text-current data-[surface=1]:bg-surface-main-surface-1 data-[surface=2]:bg-surface-main-surface-2"
                  data-component-item="kbd"
                  data-folium-inline=""
                  dir="ltr"
                >
                  <span
                    aria-label="Command"
                    className="win:hidden"
                    data-symbol="⌘"
                    role="img"
                  >
                    <span className="inline-block w-[0.6923em] overflow-clip indent-[-1.5em] align-top tracking-[3em] whitespace-pre text-transparent forced-color-adjust-none">
                      ⌘
                    </span>
                    <svg
                      aria-hidden="true"
                      fill="none"
                      height="0.6923em"
                      viewBox="3 3 18 18"
                      width="0.6923em"
                      className="-ms-[0.6923em] inline-block translate-y-[-0.0769em] align-middle"
                      data-component-item="kbd-icon"
                    >
                      <path
                        d="M9 9V6.5C9 5.11929 7.88071 4 6.5 4C5.11929 4 4 5.11929 4 6.5C4 7.88071 5.11929 9 6.5 9H9ZM9 9H15M9 9V15M15 9V6.5C15 5.11929 16.1193 4 17.5 4C18.8807 4 20 5.11929 20 6.5C20 7.88071 18.8807 9 17.5 9H15ZM15 9V15M15 15H9M15 15V17.5C15 18.8807 16.1193 20 17.5 20C18.8807 20 20 18.8807 20 17.5C20 16.1193 18.8807 15 17.5 15H15ZM9 15V17.5C9 18.8807 7.88071 20 6.5 20C5.11929 20 4 18.8807 4 17.5C4 16.1193 5.11929 15 6.5 15H9Z"
                        stroke="currentColor"
                        strokeLinecap="square"
                        strokeWidth="2"
                      />
                    </svg>
                  </span>
                  <span className="hidden win:inline">Ctrl</span>
                  <span
                    aria-hidden="true"
                    className="hidden win:inline"
                    data-component-item="kbd-separator"
                  >
                    +
                  </span>
                  <span>K</span>
                </kbd>
              </span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <Dialog open={navOpen} onOpenChange={setNavOpen}>
        <DialogContent
          className="flex flex-col gap-0 overflow-hidden bg-surface-main-surface-1 p-0 shadow-stronger max-sm:inset-x-0 max-sm:top-auto max-sm:bottom-0 max-sm:h-auto max-sm:max-h-[calc(100dvh-2rem)] max-sm:w-full max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-t-box-10 sm:inset-y-4 sm:right-4 sm:left-auto sm:h-[calc(100dvh-2rem)] sm:w-137.5 sm:max-w-137.5 sm:translate-x-0 sm:translate-y-0 sm:rounded-box-10"
        >
          <DialogTitle className="sr-only">Navigation</DialogTitle>
          <DialogDescription className="sr-only">
            Browse all pages and components.
          </DialogDescription>
          <div
            aria-hidden="true"
            className="mx-auto mt-2 h-1 w-12 shrink-0 rounded-full bg-stroke-main-strong sm:hidden"
          />
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-4 base-ui-disable-scrollbar">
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
