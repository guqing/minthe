"use client"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@minthe/ui/table"

export function TableSummaryDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Table>
        <TableCaption>Storage usage by workspace</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Workspace</TableHead>
            <TableHead>Used</TableHead>
            <TableHead>Quota</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Documentation</TableCell>
            <TableCell>620 GB</TableCell>
            <TableCell>1 TB</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Marketing</TableCell>
            <TableCell>310 GB</TableCell>
            <TableCell>500 GB</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Archive</TableCell>
            <TableCell>470 GB</TableCell>
            <TableCell>1 TB</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell>1.4 TB</TableCell>
            <TableCell>2.5 TB</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
