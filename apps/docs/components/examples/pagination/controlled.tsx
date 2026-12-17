"use client"

import * as React from "react"
import { Pagination } from "@minthe/ui/pagination"

export function PaginationControlledDemo() {
  const [page, setPage] = React.useState(3)

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <Pagination page={page} pageCount={8} onPageChange={setPage} />
      <p className="text-meta-sm text-muted-foreground">
        Selected page: {page}
      </p>
    </div>
  )
}
