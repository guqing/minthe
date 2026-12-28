"use client";

import { Table } from "@minthe-ui/ui/table";
import type { TableColumn } from "@minthe-ui/ui/table";
import { useState } from "react";

type Page = {
  id: number;
  path: string;
  status: string | null;
  views: number;
};

const STATUS_OPTIONS = [
  { label: "Published", value: "published" },
  { label: "Draft", value: "draft" },
  { label: "Hidden", value: "hidden" },
];

const COLUMNS: TableColumn<Page>[] = [
  { id: "path", label: "Page", minSize: 120 },
  {
    defaultSize: 140,
    id: "status",
    kind: "select",
    options: STATUS_OPTIONS,
    placeholder: "No status",
  },
  { defaultSize: 90, id: "views", type: "number" },
];

const INITIAL_ROWS: Page[] = [
  { id: 1, path: "/quickstart", status: "published", views: 18_420 },
  { id: 2, path: "/changelog", status: "draft", views: 0 },
  { id: 3, path: "/api", status: null, views: 2740 },
];

const SelectCellExample = () => {
  const [rows, setRows] = useState(INITIAL_ROWS);
  return (
    <div className="w-full">
      <Table.Root
        aria-label="Pages"
        columns={COLUMNS}
        onRowChange={(row) => {
          setRows((current) =>
            current.map((item) => (item.id === row.id ? row : item))
          );
        }}
        rows={rows}
      />
    </div>
  );
};

export default SelectCellExample;