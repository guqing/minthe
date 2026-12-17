import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Command, type CommandItemData } from "./command"

const items: CommandItemData[] = [
  { value: "publish", label: "Publish" },
  { value: "preview", label: "Preview" },
  { value: "settings", label: "Settings" },
]

describe("Command", () => {
  it("filters the list from the input", async () => {
    const user = userEvent.setup()
    render(<Command items={items} defaultOpen />)

    expect(await screen.findByRole("option", { name: "Publish" })).toBeInTheDocument()

    await user.type(screen.getByRole("combobox"), "prev")
    expect(
      await screen.findByRole("option", { name: "Preview" })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("option", { name: "Publish" })
    ).not.toBeInTheDocument()
  })

  it("calls onSelect when an item is clicked", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<Command items={items} defaultOpen onSelect={onSelect} />)

    await user.click(await screen.findByRole("option", { name: "Settings" }))
    expect(onSelect).toHaveBeenCalledWith(items[2])
  })
})
