"use client";

import { Table } from "@minthe-ui/ui/table";
import type { TableColumn } from "@minthe-ui/ui/table";

type Deployment = {
  id: number;
  commit: string;
  branch: string;
};

const BRANCHES = ["main", "docs/pricing", "fix/links"];

const ROWS: Deployment[] = Array.from({ length: 24 }, (_, index) => ({
  branch: BRANCHES[index % BRANCHES.length] ?? "main",
  commit: (5_000_000 + index * 4099).toString(16),
  id: index + 1,
}));

const COLUMNS: TableColumn<Deployment>[] = [
  { id: "index", kind: "index" },
  { defaultSize: 100, id: "commit" },
  { id: "branch", minSize: 120 },
];

const PagesExample = () => (
  <div className="w-full">
    <Table.Root
      aria-label="Deployments"
      columns={COLUMNS}
      pageSize={10}
      rows={ROWS}
    />
  </div>
);

export default PagesExample;