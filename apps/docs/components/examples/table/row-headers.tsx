"use client"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@minthe/ui/table"

export function TableRowHeadersDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Table>
        <TableCaption>Seat limits by plan</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Plan</TableHead>
            <TableHead>Requests</TableHead>
            <TableHead>Seats</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableHead scope="row" variant="row">
              Starter
            </TableHead>
            <TableCell>10,000</TableCell>
            <TableCell>2</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row" variant="row">
              Growth
            </TableHead>
            <TableCell>100,000</TableCell>
            <TableCell>10</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row" variant="row">
              Enterprise
            </TableHead>
            <TableCell>Unlimited</TableCell>
            <TableCell>Custom</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}
