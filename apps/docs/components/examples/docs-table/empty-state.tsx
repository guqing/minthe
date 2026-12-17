"use client"

import {
  DocsTable,
  type DocsTableColumn,
  type DocsTableRow,
} from "@minthe/ui/docs-table"

const columns: DocsTableColumn[] = [
  { key: "key", header: "Key" },
  { key: "value", header: "Value" },
]

const rows: DocsTableRow[] = []

export function DocsTableEmptyStateDemo() {
  return (
    <DocsTable
      columns={columns}
      rows={rows}
      rowHeader
      emptyMessage="No environment variables yet."
      caption="Environment variables"
    />
  )
}
