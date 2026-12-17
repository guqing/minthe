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

export function AlertDialogDeleteConfirmDemo() {
  const [status, setStatus] = React.useState("Page still exists")

  return (
    <div className="flex flex-col items-start gap-2">
      <AlertDialog>
        <AlertDialogTrigger
          render={<Button variant="destructive" size="base" />}
        >
          Delete page
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete page?</AlertDialogTitle>
            <AlertDialogDescription>
              This page and its subpages will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              render={<Button variant="secondary" size="base" />}
              onClick={() => setStatus("Page still exists")}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              render={<Button variant="destructive" size="base" />}
              onClick={() => setStatus("Page deleted")}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
