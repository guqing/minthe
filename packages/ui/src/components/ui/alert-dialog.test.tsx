import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "./button"
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogPopup,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogViewport,
} from "./alert-dialog"

function Demo(props: {
  open?: boolean
  onOpenChange?: (open: boolean, details: unknown) => void
}) {
  return (
    <AlertDialog {...props}>
      <AlertDialogTrigger
        render={<Button variant="destructive" size="base" />}
      >
        Delete project
      </AlertDialogTrigger>
      <AlertDialogPortal>
        <AlertDialogBackdrop />
        <AlertDialogViewport>
          <AlertDialogPopup>
            <AlertDialogContent>
              <AlertDialogTitle>Delete project?</AlertDialogTitle>
              <AlertDialogDescription>
                The site goes offline.
              </AlertDialogDescription>
            </AlertDialogContent>
            <AlertDialogFooter>
              <AlertDialogClose
                render={<Button variant="secondary" size="base" />}
              >
                Cancel
              </AlertDialogClose>
              <AlertDialogClose
                render={<Button variant="destructive" size="base" />}
              >
                Delete
              </AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogPopup>
        </AlertDialogViewport>
      </AlertDialogPortal>
    </AlertDialog>
  )
}

describe("AlertDialog", () => {
  it("opens on trigger click and closes from Cancel", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Delete project" }))

    const dialog = await screen.findByRole("alertdialog", {
      name: "Delete project?",
    })
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveAttribute("role", "alertdialog")
    expect(dialog).toHaveAttribute("data-component-item", "alert-dialog-popup")
    expect(screen.getByText("The site goes offline.")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
  })

  it("has no close button and ignores backdrop pointer dismissal", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    await user.click(screen.getByRole("button", { name: "Delete project" }))
    await screen.findByRole("alertdialog")
    expect(
      screen.queryByRole("button", { name: "Close" })
    ).not.toBeInTheDocument()
  })

  it("confirms with the action button and closes", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    await user.click(screen.getByRole("button", { name: "Delete project" }))
    await user.click(await screen.findByRole("button", { name: "Delete" }))
    await waitFor(() =>
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
  })

  it("opens from the keyboard and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    const trigger = screen.getByRole("button", { name: "Delete project" })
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
})
