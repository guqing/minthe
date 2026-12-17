import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "./button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerSwipeArea,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer"

function Demo(props: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean, details: unknown) => void
  onSave?: () => void
}) {
  return (
    <Drawer {...props}>
      <DrawerTrigger render={<Button variant="secondary" size="base" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Project settings</DrawerTitle>
          <DrawerDescription>Update the project name and domain.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button variant="secondary" size="base" />}>
            Cancel
          </DrawerClose>
          <Button variant="primary" size="base" onClick={props.onSave}>
            Save
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

describe("Drawer", () => {
  it("opens on trigger click with a labelled dialog and closes from the footer", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Open drawer" }))
    const dialog = await screen.findByRole("dialog", {
      name: "Project settings",
    })
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveAttribute("data-slot", "drawer-content")

    await user.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("closes from the header close button and exposes the close label", async () => {
    const user = userEvent.setup()
    render(<Demo defaultOpen />)

    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    const close = screen.getByRole("button", { name: "Close" })
    await user.click(close)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("button", { name: "Open drawer" })
    await user.click(trigger)
    expect(await screen.findByRole("dialog")).toBeInTheDocument()

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    expect(trigger).toHaveFocus()
  })

  it("supports controlled open state", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<Demo open onOpenChange={onOpenChange} />)

    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    await user.keyboard("{Escape}")
    expect(onOpenChange).toHaveBeenCalled()
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(false)
    expect(screen.getByRole("dialog")).toBeInTheDocument()
  })

  it("exposes the default right swipe direction and renders DrawerSwipeArea", async () => {
    render(
      <Drawer defaultOpen>
        <DrawerSwipeArea data-testid="swipe-area" className="w-4" />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Edge panel</DrawerTitle>
            <DrawerDescription>Default direction.</DrawerDescription>
          </DrawerHeader>
        </DrawerContent>
      </Drawer>
    )

    const dialog = await screen.findByRole("dialog")
    expect(dialog).toHaveAttribute("data-swipe-direction", "right")
    const swipeArea = screen.getByTestId("swipe-area")
    expect(swipeArea).toHaveAttribute("data-slot", "drawer-swipe-area")
  })
})
