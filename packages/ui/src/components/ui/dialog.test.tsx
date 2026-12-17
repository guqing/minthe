import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Button } from "./button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./dialog"

function Demo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="primary" size="base" />}>
        Open
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Publish this page?</DialogTitle>
        <DialogDescription>Readers will see the new version.</DialogDescription>
      </DialogContent>
    </Dialog>
  )
}

describe("Dialog", () => {
  it("opens on trigger and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Open" }))
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    expect(screen.getByText("Publish this page?")).toBeInTheDocument()

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("renders a labelled close button", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByRole("button", { name: "Open" }))
    expect(
      await screen.findByRole("button", { name: "Close" })
    ).toBeInTheDocument()
  })
})
