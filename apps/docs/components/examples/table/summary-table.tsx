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
            <TableHead className="text-right">Used</TableHead>
            <TableHead className="text-right">Quota</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Documentation</TableCell>
            <TableCell className="text-right">620 GB</TableCell>
            <TableCell className="text-right">1 TB</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Marketing</TableCell>
            <TableCell className="text-right">310 GB</TableCell>
            <TableCell className="text-right">500 GB</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Archive</TableCell>
            <TableCell className="text-right">470 GB</TableCell>
            <TableCell className="text-right">1 TB</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell className="text-right">1.4 TB</TableCell>
            <TableCell className="text-right">2.5 TB</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
