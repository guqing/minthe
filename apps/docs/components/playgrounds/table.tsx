"use client"

import { useState } from "react"
import { Table, type TableColumn } from "@minthe/ui/table"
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

function buildCode(
  sortMode: SortMode,
  rowSelectionMode: RowSelectionMode,
  loading: boolean
) {
  const props = [
    'aria-label="Members"',
    "columns={COLUMNS}",
    loading ? "loading" : null,
    "rows={ROWS}",
    sortMode === "none" ? null : 'sortMode="single"',
    rowSelectionMode === "none" ? null : 'rowSelectionMode="multiple"',
  ].filter(Boolean)
  return `import { Table } from "@minthe/ui/table";
import type { TableColumn } from "@minthe/ui/table";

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

<Table
  ${props.join("\n  ")}
/>`
}

export function TablePlayground() {
  const [sortMode, setSortMode] = useState<SortMode>("none")
  const [rowSelectionMode, setRowSelectionMode] =
    useState<RowSelectionMode>("none")
  const [loading, setLoading] = useState(false)

  return (
    <PlaygroundPanel
      language="tsx"
      code={buildCode(sortMode, rowSelectionMode, loading)}
      preview={
        <div className="w-full">
          <Table
            key={`${sortMode}-${rowSelectionMode}-${loading}`}
            aria-label="Members"
            columns={COLUMNS}
            loading={loading}
            rows={ROWS}
            rowSelectionMode={rowSelectionMode}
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
