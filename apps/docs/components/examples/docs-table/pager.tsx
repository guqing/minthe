"use client"

import {
  DocsTable,
  type DocsTableColumn,
  type DocsTableRow,
} from "@minthe/ui/docs-table"

const columns: DocsTableColumn[] = [
  { key: "key", header: "Key" },
  { key: "value", header: "Value" },
  { key: "type", header: "Type" },
]

const rows: DocsTableRow[] = Array.from({ length: 5 }, (_, index) => ({
  id: `row-${index + 1}`,
  cells: {
    key: `key_${index + 1}`,
    value: `value_${index + 1}`,
    type: {
      badge: {
        label: index % 2 === 0 ? "string" : "number",
        variant: "secondary",
      },
    },
  },
}))

export function DocsTablePagerDemo() {
  return (
    <DocsTable
      columns={columns}
      rows={rows}
      rowHeader
      pageSize={2}
      caption="Environment variables"
    />
  )
}
