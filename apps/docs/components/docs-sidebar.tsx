"use client"

import Link from "next/link"
import type { NavGroup } from "@/content/docs-nav"
import { NavList } from "@/components/nav-list"

export function DocsSidebar({ groups }: { groups: NavGroup[] }) {
  return (
    <div className="flex min-h-full flex-col px-3 py-4">
      <nav aria-label="Documentation navigation">
        <NavList groups={groups} />
      </nav>
      <p className="mt-8 px-2 pb-2 text-meta-sm text-muted-foreground">
        Every page is plain Markdown for agents. The index is at{" "}
        <Link
          href="/llms.txt"
          className="text-foreground underline-offset-2 outline-none hover:underline focus-visible:shadow-focus-ring"
        >
          /llms.txt
        </Link>
        .
      </p>
    </div>
  )
}
