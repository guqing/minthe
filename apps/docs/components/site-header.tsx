"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Drawer,
  DrawerBackdrop,
  DrawerContent,
  DrawerPopup,
  DrawerPortal,
  DrawerViewport,
} from "@minthe-ui/ui/drawer"
import { ThemeToggle } from "@/components/theme-toggle"
import { MintheMark } from "@/components/minthe-mark"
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
                <MintheMark className="flex h-5 items-center" />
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

      <Drawer open={navOpen} onOpenChange={setNavOpen}>
        <DrawerPortal>
          <DrawerBackdrop />
          <DrawerViewport>
            <DrawerPopup aria-label="Navigation">
              <DrawerContent>
                <nav
                  aria-label="Docs"
                  className="-mx-3 pt-2 pb-3.5 sm:-mx-2 sm:pb-0"
                >
                  <NavList
                    groups={navGroups}
                    onNavigate={() => setNavOpen(false)}
                  />
                </nav>
              </DrawerContent>
            </DrawerPopup>
          </DrawerViewport>
        </DrawerPortal>
      </Drawer>

      <SearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        entries={searchEntries}
      />
    </>
  )
}
