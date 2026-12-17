"use client"

import {
  DocsTable,
  type DocsTableColumn,
  type DocsTableRow,
} from "@minthe/ui/docs-table"

const columns: DocsTableColumn[] = [
  { key: "event", header: "Event" },
  { key: "actor", header: "Actor" },
  { key: "time", header: "Time" },
]

const rows: DocsTableRow[] = Array.from({ length: 7 }, (_, index) => ({
  id: `event-${index + 1}`,
  cells: {
    event: {
      badge: {
        label: index % 2 === 0 ? "deploy" : "invite",
        variant: index % 2 === 0 ? "info" : "outline",
      },
    },
    actor: `user_${index + 1}`,
    time: { copyable: `2026-12-${String(index + 10).padStart(2, "0")} 09:00` },
  },
}))

export function DocsTablePagedContentDemo() {
  return (
    <DocsTable
      columns={columns}
      rows={rows}
      rowHeader
      pageSize={3}
      caption="Audit log entries"
    />
  )
}
