"use client"

import { Pagination } from "@minthe/ui/pagination"

export function PaginationDisabledDemo() {
  return (
    <Pagination
      pageCount={5}
      defaultPage={2}
      disabled
      className="max-w-xl"
    />
  )
}
