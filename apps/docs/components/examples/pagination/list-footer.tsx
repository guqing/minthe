"use client"

import { Pagination } from "@minthe/ui/pagination"

const entries = [
  { id: "deploy-1042", message: "Deployed preview to production", time: "09:42" },
  { id: "deploy-1041", message: "Verified custom domain", time: "09:15" },
  { id: "deploy-1040", message: "Rebuilt search index", time: "08:58" },
]

export function PaginationListFooterDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <ul className="flex flex-col divide-y divide-border rounded-lg border border-border bg-card">
        {entries.map((entry) => (
          <li
            key={entry.id}
            className="flex items-center justify-between gap-4 px-3 py-2 text-body"
          >
            <span>{entry.message}</span>
            <span className="text-meta-sm text-muted-foreground">
              {entry.time}
            </span>
          </li>
        ))}
      </ul>
      <Pagination
        pageCount={5}
        defaultPage={2}
        totalItems={42}
        pageSize={10}
      />
    </div>
  )
}
