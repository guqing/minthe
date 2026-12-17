import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "./button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog"

function Demo(props: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean, details: unknown) => void
  onConfirm?: () => void
}) {
  return (
    <AlertDialog {...props}>
      <AlertDialogTrigger render={<Button variant="destructive" size="base" />}>
        Discard draft
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Discard draft?</AlertDialogTitle>
          <AlertDialogDescription>
            You can&apos;t undo this action.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel render={<Button variant="secondary" size="base" />}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            render={
              <Button
                variant="destructive"
                size="base"
                onClick={props.onConfirm}
              />
            }
          >
            Discard
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

describe("AlertDialog", () => {
  it("opens on trigger click and closes from Cancel", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Discard draft" }))
    const dialog = await screen.findByRole("alertdialog", {
      name: "Discard draft?",
    })
    expect(dialog).toBeInTheDocument()
    expect(screen.getByText("You can't undo this action.")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
  })

  it("confirms with the action button and closes", async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    render(<Demo onConfirm={onConfirm} />)

    await user.click(screen.getByRole("button", { name: "Discard draft" }))
    await user.click(await screen.findByRole("button", { name: "Discard" }))

    expect(onConfirm).toHaveBeenCalledTimes(1)
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
  })

  it("opens from the keyboard and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("button", { name: "Discard draft" })
    trigger.focus()
    await user.keyboard("{Enter}")
    expect(await screen.findByRole("alertdialog")).toBeInTheDocument()

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
  })

  it("supports controlled open state", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<Demo open onOpenChange={onOpenChange} />)

    expect(await screen.findByRole("alertdialog")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onOpenChange).toHaveBeenCalled()
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(false)
    expect(screen.getByRole("alertdialog")).toBeInTheDocument()
  })

  it("closes with AlertDialogClose", async () => {
    const user = userEvent.setup()
    render(
      <AlertDialog defaultOpen>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Unsaved changes</AlertDialogTitle>
            <AlertDialogDescription>
              Review your edits before leaving.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogClose>Dismiss</AlertDialogClose>
        </AlertDialogContent>
      </AlertDialog>
    )

    expect(await screen.findByRole("alertdialog")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Dismiss" }))
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
  })
})
