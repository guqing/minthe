import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Button } from "./button"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
} from "./dialog"

function Demo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="primary" size="base" />}>
        Open
      </DialogTrigger>
      <DialogPortal>
        <DialogBackdrop />
        <DialogViewport>
          <DialogPopup>
            <DialogHeader>
              <DialogTitle>Publish this page?</DialogTitle>
              <DialogDescription>
                Readers will see the new version.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary" size="base" />}>
                Cancel
              </DialogClose>
            </DialogFooter>
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>
  )
}

describe("Dialog", () => {
  it("opens on trigger and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Open" }))

    const dialog = await screen.findByRole("dialog", {
      name: "Publish this page?",
    })
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveAttribute("data-variant", "default")
    expect(screen.getByText("Readers will see the new version.")).toBeInTheDocument()

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("renders a corner close button with an accessible name", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    await user.click(screen.getByRole("button", { name: "Open" }))
    const close = await screen.findByRole("button", { name: "Close" })
    expect(close).toHaveAttribute("data-component-item", "dialog-corner-close")
    await user.click(close)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("supports the document variant with inner content", async () => {
    const user = userEvent.setup()
    render(
      <Dialog variant="document">
        <DialogTrigger render={<Button variant="secondary" size="base" />}>
          What's new
        </DialogTrigger>
        <DialogPortal>
          <DialogBackdrop />
          <DialogViewport>
            <DialogPopup>
              <DialogHeader>
                <DialogTitle>Changelog</DialogTitle>
                <DialogDescription>Nov 28</DialogDescription>
              </DialogHeader>
              <DialogContent>Body</DialogContent>
            </DialogPopup>
          </DialogViewport>
        </DialogPortal>
      </Dialog>
    )
    await user.click(screen.getByRole("button", { name: "What's new" }))
    const popup = await screen.findByRole("dialog")
    expect(popup).toHaveAttribute("data-variant", "document")
    expect(
      document.querySelector('[data-component-item="dialog-content"]')
    ).toHaveTextContent("Body")
  })

  it("renders the announcement variant without a backdrop", async () => {
    const user = userEvent.setup()
    render(
      <Dialog variant="announcement">
        <DialogTrigger render={<Button variant="secondary" size="base" />}>
          Show news
        </DialogTrigger>
        <DialogPortal>
          <DialogBackdrop />
          <DialogViewport>
            <DialogPopup>
              <DialogHeader>
                <DialogTitle>Dark mode</DialogTitle>
              </DialogHeader>
            </DialogPopup>
          </DialogViewport>
        </DialogPortal>
      </Dialog>
    )
    await user.click(screen.getByRole("button", { name: "Show news" }))
    const popup = await screen.findByRole("dialog")
    expect(popup).toHaveAttribute("data-variant", "announcement")
    expect(
      document.querySelector('[data-component-item="dialog-backdrop"]')
    ).not.toBeInTheDocument()
  })
})
