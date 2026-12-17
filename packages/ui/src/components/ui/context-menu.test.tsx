import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "./context-menu"

function Demo(props: {
  open?: boolean
  onOpenChange?: (open: boolean, details: unknown) => void
  onSelect?: () => void
}) {
  return (
    <ContextMenu {...props}>
      <ContextMenuTrigger>Right click here</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>Actions</ContextMenuLabel>
          <ContextMenuItem onClick={props.onSelect}>Duplicate</ContextMenuItem>
          <ContextMenuItem>Rename</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem defaultChecked>
          Show grid
        </ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

describe("ContextMenu", () => {
  it("opens on right click and runs an item action", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<Demo onSelect={onSelect} />)

    const trigger = screen.getByText("Right click here")
    expect(screen.queryByRole("menu")).not.toBeInTheDocument()

    fireEvent.contextMenu(trigger)
    expect(await screen.findByRole("menu")).toBeInTheDocument()

    await user.click(screen.getByRole("menuitem", { name: "Duplicate" }))
    expect(onSelect).toHaveBeenCalledTimes(1)
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  })

  it("moves focus into the menu, highlights with ArrowDown, and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    fireEvent.contextMenu(screen.getByText("Right click here"))
    const menu = await screen.findByRole("menu")

    await waitFor(() => expect(menu.contains(document.activeElement)).toBe(true))

    await user.keyboard("{ArrowDown}")
    await waitFor(() =>
      expect(
        screen.getByRole("menuitem", { name: "Duplicate" })
      ).toHaveAttribute("data-highlighted", "")
    )

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  })

  it("toggles checkbox items with aria-checked", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    fireEvent.contextMenu(screen.getByText("Right click here"))
    const checkbox = await screen.findByRole("menuitemcheckbox", {
      name: "Show grid",
    })
    expect(checkbox).toHaveAttribute("aria-checked", "true")

    await user.click(checkbox)
    expect(checkbox).toHaveAttribute("aria-checked", "false")
  })

  it("supports controlled open state", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<Demo open onOpenChange={onOpenChange} />)

    expect(await screen.findByRole("menu")).toBeInTheDocument()
    await user.keyboard("{Escape}")
    expect(onOpenChange).toHaveBeenCalled()
    expect(screen.getByRole("menu")).toBeInTheDocument()
  })
})
