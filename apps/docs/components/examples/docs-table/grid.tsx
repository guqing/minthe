"use client"

import { Table } from "@minthe-ui/ui/docs-table";

const ROWS = [
  {
    enterprise: "Custom",
    free: "100",
    label: "Requests per minute",
    pro: "10,000",
  },
  { enterprise: "Custom", free: "1", label: "Seats", pro: "5" },
  { enterprise: "Unlimited", free: "1", label: "Custom domains", pro: "3" },
];

const GridExample = () => (
  <Table.Root className="w-full" variant="grid">
    <Table.Content aria-label="Limits per plan">
      <Table.Header>
        <Table.Row>
          <Table.Cell />
          <Table.HeaderCell>Free</Table.HeaderCell>
          <Table.HeaderCell>Pro</Table.HeaderCell>
          <Table.HeaderCell>Enterprise</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {ROWS.map((row) => (
          <Table.Row key={row.label}>
            <Table.RowHeader>{row.label}</Table.RowHeader>
            <Table.Cell data-numeric>{row.free}</Table.Cell>
            <Table.Cell data-numeric>{row.pro}</Table.Cell>
            <Table.Cell>{row.enterprise}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Content>
  </Table.Root>
);

export default GridExample;
