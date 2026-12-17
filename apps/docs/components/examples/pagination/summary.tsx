"use client"

import { Pagination } from "@minthe/ui/pagination"

export function PaginationSummaryDemo() {
  return (
    <Pagination
      pageCount={5}
      defaultPage={2}
      totalItems={42}
      pageSize={10}
      className="max-w-xl"
    />
  )
}
