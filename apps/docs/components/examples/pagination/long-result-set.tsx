"use client"

import * as React from "react"
import { Pagination } from "@minthe/ui/pagination"

export function PaginationLongResultSetDemo() {
  const [page, setPage] = React.useState(6)

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <Pagination page={page} pageCount={12} onPageChange={setPage} />
      <p className="text-meta-sm text-muted-foreground">
        Showing page {page} of 12
      </p>
    </div>
  )
}
