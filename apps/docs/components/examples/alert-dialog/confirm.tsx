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

export function AlertDialogConfirmDemo() {
  const [status, setStatus] = React.useState("Draft intact")

  return (
    <div className="flex flex-col items-start gap-2">
      <AlertDialog>
        <AlertDialogTrigger
          render={<Button variant="destructive" size="base" />}
        >
          Discard draft
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Discard draft?</AlertDialogTitle>
            <AlertDialogDescription>
              You can&apos;t undo this action. The draft will be removed from
              all collaborators.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              render={<Button variant="secondary" size="base" />}
              onClick={() => setStatus("Draft intact")}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              render={<Button variant="destructive" size="base" />}
              onClick={() => setStatus("Draft discarded")}
            >
              Discard
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
