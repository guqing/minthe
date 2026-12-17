import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Button } from "./button"
import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTitle,
  PopoverTrigger,
} from "./popover"

function Demo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" size="base" />}>
        Notifications
      </PopoverTrigger>
      <PopoverPortal>
        <PopoverPositioner align="start">
          <PopoverPopup className="w-64">
            <PopoverHeader>
              <PopoverTitle>Notifications</PopoverTitle>
              <PopoverDescription>You are all caught up.</PopoverDescription>
            </PopoverHeader>
            <PopoverFooter>
              <PopoverClose render={<Button variant="secondary" size="small" />}>
                Close
              </PopoverClose>
            </PopoverFooter>
          </PopoverPopup>
        </PopoverPositioner>
      </PopoverPortal>
    </Popover>
  )
}

describe("Popover", () => {
  it("opens on trigger click and exposes parts", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Notifications" }))
    const popup = await screen.findByRole("dialog", { name: "Notifications" })
    expect(popup).toHaveAttribute("data-component-item", "popover-popup")
    expect(screen.getByText("You are all caught up.")).toBeInTheDocument()
    expect(
      popup.closest('[data-component-item="popover-positioner"]')
    ).toHaveAttribute("data-align", "start")
  })

  it("closes from PopoverClose and on Escape", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    await user.click(screen.getByRole("button", { name: "Notifications" }))
    await user.click(await screen.findByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )

    await user.click(screen.getByRole("button", { name: "Notifications" }))
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })
})
