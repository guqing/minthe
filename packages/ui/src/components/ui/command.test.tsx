import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Command,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandLinkItem,
  CommandList,
  CommandRoot,
  type CommandItemData,
} from "./command"

const items: CommandItemData[] = [
  { value: "publish", label: "Publish" },
  { value: "preview", label: "Preview" },
  { value: "settings", label: "Settings" },
]

const pages = [
  { label: "Quickstart", value: "quickstart" },
  { label: "Custom domains", value: "domains" },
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

  it("marks only the highlighted option with aria-selected", async () => {
    render(
      <CommandRoot items={pages} autoHighlight="always">
        <CommandInput aria-label="Search" />
        <CommandList>
          {(item: (typeof pages)[number]) => (
            <CommandItem key={item.value} value={item}>
              <CommandItemText>{item.label}</CommandItemText>
            </CommandItem>
          )}
        </CommandList>
      </CommandRoot>
    )

    const first = await screen.findByRole("option", { name: "Quickstart" })
    expect(first).toHaveAttribute("aria-selected", "true")
    expect(
      screen.getByRole("option", { name: "Custom domains" })
    ).toHaveAttribute("aria-selected", "false")
  })

  it("keeps the anchor and adds aria-selected on link items", async () => {
    render(
      <CommandRoot items={pages} autoHighlight="always">
        <CommandInput aria-label="Search" />
        <CommandList>
          {(item: (typeof pages)[number]) => (
            <CommandLinkItem
              key={item.value}
              value={item}
              href={`/docs/${item.value}`}
            >
              <CommandItemText>{item.label}</CommandItemText>
            </CommandLinkItem>
          )}
        </CommandList>
      </CommandRoot>
    )

    const first = await screen.findByRole("option", { name: "Quickstart" })
    expect(first.tagName).toBe("A")
    expect(first).toHaveAttribute("href", "/docs/quickstart")
    expect(first).toHaveAttribute("aria-selected", "true")
    expect(
      screen.getByRole("option", { name: "Custom domains" })
    ).toHaveAttribute("aria-selected", "false")
  })
})
