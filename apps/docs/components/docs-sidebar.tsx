"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import type { NavGroup } from "@/content/docs-nav"
import { NavList } from "@/components/nav-list"

export function DocsSidebar({ groups }: { groups: NavGroup[] }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const scroller = root.closest<HTMLElement>("[data-sidebar-scroll]")
    if (!scroller) return
    const key = "minthe-sidebar-scroll"

    try {
      const navigation = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined
      const type = navigation?.type
      const saved: unknown = JSON.parse(sessionStorage.getItem(key) ?? "null")
      if (
        (type === "reload" || type === "back_forward") &&
        typeof saved === "number" &&
        Number.isFinite(saved)
      ) {
        scroller.scrollTop = saved
      }
    } catch {
      // Storage can be unavailable in embedded previews.
    }

    const current = root.querySelector<HTMLElement>('a[aria-current="page"]')
    if (current) {
      const view = scroller.getBoundingClientRect()
      const link = current.getBoundingClientRect()
      if (link.top < view.top + 56 || link.bottom > view.bottom - 56) {
        scroller.scrollTop +=
          link.top - view.top - (view.height - link.height) / 2
      }
    }

    const save = () => {
      try {
        sessionStorage.setItem(key, JSON.stringify(scroller.scrollTop))
      } catch {
        // Storage can be unavailable in embedded previews.
      }
    }
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") save()
    }
    window.addEventListener("pagehide", save)
    document.addEventListener("visibilitychange", onVisibilityChange)
    return () => {
      window.removeEventListener("pagehide", save)
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [pathname])

  return (
    <div ref={rootRef} className="flex w-full min-w-0 flex-col">
      <NavList groups={groups} />
    </div>
  )
}
