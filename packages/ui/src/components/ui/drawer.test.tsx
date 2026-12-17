import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "./button"
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from "./drawer"

function Demo(props: {
  open?: boolean
  onOpenChange?: (open: boolean, details: unknown) => void
}) {
  return (
    <Drawer {...props}>
      <DrawerTrigger render={<Button variant="secondary" size="base" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerPortal>
        <DrawerBackdrop />
        <DrawerViewport>
          <DrawerPopup>
            <DrawerHeader>
              <DrawerTitle>Project settings</DrawerTitle>
              <DrawerDescription>Update the project name.</DrawerDescription>
            </DrawerHeader>
            <DrawerContent>Body content</DrawerContent>
            <DrawerFooter>
              <DrawerClose render={<Button variant="secondary" size="base" />}>
                Cancel
              </DrawerClose>
            </DrawerFooter>
          </DrawerPopup>
        </DrawerViewport>
      </DrawerPortal>
    </Drawer>
  )
}

describe("Drawer", () => {
  it("opens on trigger click and closes from the footer", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Open drawer" }))

    const dialog = await screen.findByRole("dialog", {
      name: "Project settings",
    })
    expect(dialog).toHaveAttribute("data-component-item", "drawer-popup")
    expect(
      document.querySelector('[data-component-item="drawer-grabber"]')
    ).toBeInTheDocument()
    expect(
      document.querySelector('[data-component-item="drawer-content"]')
    ).toHaveTextContent("Body content")

    await user.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("renders a corner close button", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    await user.click(screen.getByRole("button", { name: "Open drawer" }))
    const close = await screen.findByRole("button", { name: "Close" })
    expect(close).toHaveAttribute("data-component-item", "drawer-corner-close")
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

  it("passes insetTop to the viewport style", async () => {
    render(
      <Drawer defaultOpen>
        <DrawerPortal>
          <DrawerBackdrop />
          <DrawerViewport insetTop="56px">
            <DrawerPopup>
              <DrawerHeader>
                <DrawerTitle>Panel</DrawerTitle>
              </DrawerHeader>
            </DrawerPopup>
          </DrawerViewport>
        </DrawerPortal>
      </Drawer>
    )
    const viewport = await screen.findByRole("dialog").then(
      (dialog) => dialog.closest('[data-component-item="drawer-viewport"]') as HTMLElement
    )
    expect(viewport.style.getPropertyValue("--drawer-inset-top")).toBe("56px")
  })
})
