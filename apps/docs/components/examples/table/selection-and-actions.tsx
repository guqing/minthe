"use client";

import { Menu } from "@minthe-ui/ui/menu";
import { Table } from "@minthe-ui/ui/table";
import type { TableColumn } from "@minthe-ui/ui/table";
import { useState } from "react";

type ApiKey = {
  id: string;
  name: string;
  key: string;
};

const INITIAL_ROWS: ApiKey[] = [
  { id: "prod", key: "mint_live_4eC39H", name: "Production" },
  { id: "staging", key: "mint_test_9aF21K", name: "Staging" },
  { id: "ci", key: "mint_test_7bD45J", name: "CI" },
];

const buildColumns = (revoke: (id: string) => void): TableColumn<ApiKey>[] => [
  { id: "name", minSize: 120 },
  { defaultSize: 200, id: "key", kind: "copy" },
  {
    cell: (row) => (
      <Menu.Item
        onClick={() => {
          revoke(row.id);
        }}
        variant="destructive"
      >
        Revoke
      </Menu.Item>
    ),
    id: "actions",
    kind: "actions",
  },
];

const SelectionAndActionsExample = () => {
  const [rows, setRows] = useState(INITIAL_ROWS);
  const columns = buildColumns((id) => {
    setRows((current) => current.filter((item) => item.id !== id));
  });
  return (
    <div className="w-full">
      <Table.Root
        aria-label="API keys"
        columns={columns}
        empty="No API keys yet."
        rowSelectionMode="multiple"
        rows={rows}
      />
    </div>
  );
};

export default SelectionAndActionsExample;