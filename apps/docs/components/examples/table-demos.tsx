"use client"

import { Badge } from "@minthe/ui/badge"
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

export function TableDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Table>
        <TableCaption>Monthly API usage by plan</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Plan</TableHead>
            <TableHead>Requests</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Starter</TableCell>
            <TableCell>10,000</TableCell>
            <TableCell>
              <Badge variant="success" size="small">
                Active
              </Badge>
            </TableCell>
          </TableRow>
          <TableRow data-state="selected">
            <TableCell>Growth</TableCell>
            <TableCell>100,000</TableCell>
            <TableCell>
              <Badge variant="info" size="small">
                Current
              </Badge>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Enterprise</TableCell>
            <TableCell>Unlimited</TableCell>
            <TableCell>
              <Badge variant="outline" size="small">
                Custom
              </Badge>
            </TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell>110,000</TableCell>
            <TableCell />
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
