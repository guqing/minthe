"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@minthe/ui/alert-dialog"

export function AlertDialogStackedDemo() {
  const [status, setStatus] = React.useState("No transfer")

  return (
    <div className="flex flex-col items-start gap-2">
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="secondary" size="base" />}>
          Transfer ownership
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Transfer ownership?</AlertDialogTitle>
            <AlertDialogDescription>
              The new owner will be able to manage billing and access for this
              project.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col-reverse sm:flex-col-reverse">
            <AlertDialogAction
              render={<Button variant="primary" size="base" />}
              onClick={() => setStatus("Ownership transferred")}
            >
              Transfer
            </AlertDialogAction>
            <AlertDialogCancel
              render={<Button variant="secondary" size="base" />}
              onClick={() => setStatus("No transfer")}
            >
              Cancel
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
