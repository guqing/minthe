"use client"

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

export function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" size="base" />}>
        Discard draft
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Discard draft?</AlertDialogTitle>
          <AlertDialogDescription>
            You can&apos;t undo this action. The draft will be removed from all
            collaborators.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel render={<Button variant="secondary" size="base" />}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            render={<Button variant="destructive" size="base" />}
          >
            Discard
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export function AlertDialogStackedDemo() {
  return (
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
          <AlertDialogAction render={<Button variant="primary" size="base" />}>
            Transfer
          </AlertDialogAction>
          <AlertDialogCancel render={<Button variant="secondary" size="base" />}>
            Cancel
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
