"use client"

import { useId } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@minthe-ui/ui/cn"
import type { NavGroup } from "@/content/docs-nav"

export function NavList({
  groups,
  onNavigate,
}: {
  groups: NavGroup[]
  onNavigate?: () => void
}) {
  const pathname = usePathname()
  const baseId = useId()

  return (
    <div className="flex flex-col gap-7">
      {groups.map((group, groupIndex) => {
        const headingId = `${baseId}-${groupIndex}`
        return (
          <div key={group.title} className="flex flex-col gap-0.5">
            <p
              id={headingId}
              className="flex h-7 items-center px-2 text-13-regular text-text-main-weak"
            >
              {group.title}
            </p>
            <ul
              aria-labelledby={headingId}
              className="flex flex-col gap-0.5"
            >
              {group.items.map((item) => {
                const active = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex h-7 items-center gap-2 rounded-6 px-2 transition-colors duration-150 focus-visible:shadow-focus-ring focus-visible:outline-hidden motion-reduce:transition-none",
                        active
                          ? "bg-surface-hover-base-strong text-14-bold text-text-main-strong forced-colors:border forced-colors:border-[Highlight] forced-colors:px-[calc(--spacing(2)-1px)]"
                          : "text-14-regular text-text-main-base hover:bg-surface-hover-base hover:text-text-main-strong"
                      )}
                    >
                      {item.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
