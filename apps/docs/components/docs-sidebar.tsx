"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { NavGroup } from "@/content/docs-nav"
import { NavList } from "@/components/nav-list"

export function DocsSidebar({ groups }: { groups: NavGroup[] }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const root = rootRef.current
      if (!root) return
      const scroller = root.closest<HTMLElement>("[data-sidebar-scroll]")
      const active = root.querySelector<HTMLElement>(
        'a[aria-current="page"]'
      )
      if (!scroller || !active) return
      const scrollerRect = scroller.getBoundingClientRect()
      const activeRect = active.getBoundingClientRect()
      const centeredTop =
        scroller.scrollTop +
        activeRect.top -
        scrollerRect.top -
        (scrollerRect.height - activeRect.height) / 2
      scroller.scrollTop = Math.max(0, centeredTop)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [pathname])

  return (
    <div ref={rootRef} className="flex w-full min-w-0 flex-col px-2 py-7">
      <nav aria-label="Documentation navigation">
        <NavList groups={groups} />
      </nav>
      <p className="mt-7 px-2 text-13-regular text-text-main-weak">
        Every page is plain Markdown for agents. The index is at{" "}
        <Link
          href="/llms.txt"
          className="text-text-main-base underline underline-offset-2 outline-hidden hover:text-text-main-strong focus-visible:shadow-focus-ring"
        >
          /llms.txt
        </Link>
        .
      </p>
    </div>
  )
}
