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

export function TableEmptyStateDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Table>
        <TableCaption>Deployments for this project</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Commit</TableHead>
            <TableHead>Environment</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell colSpan={3} className="py-6 text-center">
              <span className="text-muted-foreground">
                No deployments yet.
              </span>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}
