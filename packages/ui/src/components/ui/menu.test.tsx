import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "./button"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "./menu"

function Demo(props: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean, details: unknown) => void
  onSelect?: () => void
}) {
  return (
    <Menu {...props}>
      <MenuTrigger render={<Button variant="secondary" size="base" />}>
        Actions
      </MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuLabel>Page</MenuLabel>
          <MenuItem onClick={props.onSelect}>Duplicate</MenuItem>
          <MenuItem>Rename</MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuCheckboxItem defaultChecked>Show grid</MenuCheckboxItem>
        <MenuRadioGroup defaultValue="comfortable">
          <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
          <MenuRadioItem value="compact">Compact</MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

describe("Menu", () => {
  it("opens on click, runs an item action, and closes", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<Demo onSelect={onSelect} />)

    const trigger = screen.getByRole("button", { name: "Actions" })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")
    expect(screen.queryByRole("menu")).not.toBeInTheDocument()

    await user.click(trigger)
    expect(await screen.findByRole("menu")).toBeInTheDocument()

    await user.click(screen.getByRole("menuitem", { name: "Duplicate" }))
    expect(onSelect).toHaveBeenCalledTimes(1)
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  })

  it("opens from the keyboard and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("button", { name: "Actions" })
    trigger.focus()
    await user.keyboard("{Enter}")
    expect(await screen.findByRole("menu")).toBeInTheDocument()

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    expect(trigger).toHaveFocus()
  })

  it("toggles checkbox and radio items and exposes checkable roles", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByRole("button", { name: "Actions" }))

    const checkbox = await screen.findByRole("menuitemcheckbox", {
      name: "Show grid",
    })
    expect(checkbox).toHaveAttribute("aria-checked", "true")
    await user.click(checkbox)
    expect(checkbox).toHaveAttribute("aria-checked", "false")

    const comfortable = screen.getByRole("menuitemradio", {
      name: "Comfortable",
    })
    const compact = screen.getByRole("menuitemradio", { name: "Compact" })
    expect(comfortable).toHaveAttribute("aria-checked", "true")
    await user.click(compact)
    expect(compact).toHaveAttribute("aria-checked", "true")
    expect(comfortable).toHaveAttribute("aria-checked", "false")
  })

  it("supports controlled open state", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<Demo open onOpenChange={onOpenChange} />)

    expect(await screen.findByRole("menu")).toBeInTheDocument()
    await user.keyboard("{Escape}")
    expect(onOpenChange).toHaveBeenCalled()
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(false)
    expect(screen.getByRole("menu")).toBeInTheDocument()
  })

  it("renders link items as menu items with href", async () => {
    const user = userEvent.setup()
    render(
      <Menu>
        <MenuTrigger render={<Button variant="secondary" size="base" />}>
          Open
        </MenuTrigger>
        <MenuContent>
          <MenuLinkItem href="/settings">Settings</MenuLinkItem>
        </MenuContent>
      </Menu>
    )

    await user.click(screen.getByRole("button", { name: "Open" }))
    const link = await screen.findByRole("menuitem", { name: "Settings" })
    expect(link).toHaveAttribute("href", "/settings")
  })

  it("opens a submenu from the submenu trigger", async () => {
    const user = userEvent.setup()
    render(
      <Menu>
        <MenuTrigger render={<Button variant="secondary" size="base" />}>
          Open
        </MenuTrigger>
        <MenuContent>
          <MenuSubmenu>
            <MenuSubmenuTrigger>More</MenuSubmenuTrigger>
            <MenuContent>
              <MenuItem>Archive</MenuItem>
            </MenuContent>
          </MenuSubmenu>
        </MenuContent>
      </Menu>
    )

    await user.click(screen.getByRole("button", { name: "Open" }))
    const trigger = await screen.findByRole("menuitem", { name: "More" })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")

    await user.click(trigger)
    expect(
      await screen.findByRole("menuitem", { name: "Archive" })
    ).toBeInTheDocument()
  })
})
