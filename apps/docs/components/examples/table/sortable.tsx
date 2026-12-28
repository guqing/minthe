"use client";

import { Table } from "@minthe-ui/ui/table";
import type { TableColumn } from "@minthe-ui/ui/table";

type Member = {
  id: number;
  name: string;
  role: string;
  edits: number;
};

const COLUMNS: TableColumn<Member>[] = [
  { id: "name", kind: "avatar", label: "Member", minSize: 140 },
  {
    color: (value) => (value === "Admin" ? "violet" : "gray"),
    defaultSize: 100,
    id: "role",
    kind: "badge",
  },
  { defaultSize: 100, id: "edits", type: "number" },
];

const ROWS: Member[] = [
  { edits: 128, id: 1, name: "Ana Lima", role: "Admin" },
  { edits: 42, id: 2, name: "Ben Ito", role: "Editor" },
  { edits: 7, id: 3, name: "Cleo Hart", role: "Viewer" },
];

const SortableExample = () => (
  <div className="w-full">
    <Table.Root
      aria-label="Members"
      columns={COLUMNS}
      rows={ROWS}
      sortMode="single"
    />
  </div>
);

export default SortableExample;