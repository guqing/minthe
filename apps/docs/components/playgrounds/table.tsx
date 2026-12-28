"use client"

import { useState } from "react"
import { Table, type TableColumn } from "@minthe-ui/ui/table"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

type Member = {
  id: number
  name: string
  email: string
  role: string
}

const COLUMNS: TableColumn<Member>[] = [
  { id: "name", minSize: 120 },
  { id: "email", minSize: 160 },
  { defaultSize: 100, id: "role" },
]

const ROWS: Member[] = [
  { email: "ana@example.com", id: 1, name: "Ana Lima", role: "Admin" },
  { email: "ben@example.com", id: 2, name: "Ben Ito", role: "Editor" },
  { email: "cleo@example.com", id: 3, name: "Cleo Hart", role: "Viewer" },
]

type SortMode = "none" | "single"
type RowSelectionMode = "none" | "multiple"

const DEFAULT_SELECTED_ROWS = [ROWS[0].id]

function buildCode(
  sortMode: SortMode,
  rowSelectionMode: RowSelectionMode,
  loading: boolean
) {
  const props = [
    'aria-label="Members"',
    "columns={COLUMNS}",
    rowSelectionMode === "multiple"
      ? `defaultSelectedRows={${JSON.stringify(DEFAULT_SELECTED_ROWS)}}`
      : null,
    loading ? "loading" : null,
    rowSelectionMode === "none" ? null : 'rowSelectionMode="multiple"',
    "rows={ROWS}",
    sortMode === "none" ? null : 'sortMode="single"',
  ].filter(Boolean)
  return `import { Table } from "@minthe-ui/ui/table";
import type { TableColumn } from "@minthe-ui/ui/table";

type Member = {
  id: number;
  name: string;
  email: string;
  role: string;
};

const COLUMNS: TableColumn<Member>[] = [
  { id: "name", minSize: 120 },
  { id: "email", minSize: 160 },
  { defaultSize: 100, id: "role" },
];

const ROWS: Member[] = [
  { email: "ana@example.com", id: 1, name: "Ana Lima", role: "Admin" },
  { email: "ben@example.com", id: 2, name: "Ben Ito", role: "Editor" },
  { email: "cleo@example.com", id: 3, name: "Cleo Hart", role: "Viewer" },
];

<Table.Root
  ${props.join("\n  ")}
/>`
}

export function TablePlayground() {
  const [sortMode, setSortMode] = useState<SortMode>("none")
  const [rowSelectionMode, setRowSelectionMode] =
    useState<RowSelectionMode>("multiple")
  const [loading, setLoading] = useState(false)

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Table playground preview"
      code={buildCode(sortMode, rowSelectionMode, loading)}
      preview={
        <div className="w-full">
          <Table.Root
            aria-label="Members"
            columns={COLUMNS}
            defaultSelectedRows={DEFAULT_SELECTED_ROWS}
            loading={loading}
            rowSelectionMode={rowSelectionMode}
            rows={ROWS}
            sortMode={sortMode}
          />
        </div>
      }
      controls={[
        {
          type: "segmented",
          label: "sortMode",
          value: sortMode,
          options: [
            { label: "none", value: "none" },
            { label: "single", value: "single" },
          ],
          onChange: (value) => setSortMode(value as SortMode),
        },
        {
          type: "segmented",
          label: "rowSelectionMode",
          value: rowSelectionMode,
          options: [
            { label: "none", value: "none" },
            { label: "multiple", value: "multiple" },
          ],
          onChange: (value) => setRowSelectionMode(value as RowSelectionMode),
        },
        {
          type: "switch",
          label: "loading",
          checked: loading,
          onChange: setLoading,
        },
      ]}
    />
  )
}
