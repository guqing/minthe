import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "@/components/ui/button"
import {
  CommandPalette,
  type CommandPaletteCommand,
} from "./command-palette"

const commands: CommandPaletteCommand[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    group: "Pages",
    shortcut: "G S",
  },
  {
    id: "shortcuts",
    label: "Keyboard shortcuts",
    group: "Actions",
    shortcut: "?",
    onSelect: vi.fn(),
  },
  {
    id: "site",
    label: "Site settings",
    group: "Settings",
  },
]

describe("CommandPalette", () => {
  it("opens from a trigger and shows grouped results with keyboard hints", async () => {
    const user = userEvent.setup()
    render(
      <CommandPalette
        trigger={<Button variant="secondary" size="base">Open palette</Button>}
        commands={commands}
        enableShortcut={false}
      />
    )

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Open palette" }))
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    expect(screen.getByText("Pages")).toBeInTheDocument()
    expect(screen.getByText("Actions")).toBeInTheDocument()
    expect(screen.getByText("Settings")).toBeInTheDocument()
    expect(screen.getByRole("option", { name: /Keyboard shortcuts/ })).toBeInTheDocument()
    expect(screen.getByText("Esc")).toBeInTheDocument()
    expect(screen.getByText("Move")).toBeInTheDocument()
    expect(screen.getByText("Select")).toBeInTheDocument()
  })

  it("filters commands from the Command input and selects with Enter", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <CommandPalette
        defaultOpen
        commands={commands}
        onSelect={onSelect}
        enableShortcut={false}
      />
    )

    const input = screen.getByRole("combobox")
    await user.type(input, "keyboard")
    expect(
      screen.queryByRole("option", { name: /Getting Started/ })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByText("Pages")
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole("option", { name: /Keyboard shortcuts/ })
    ).toHaveAttribute("aria-selected", "true")

    await user.keyboard("{Enter}")
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: "shortcuts" })
    )
    expect(commands[1]?.onSelect).toHaveBeenCalledTimes(1)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("moves the active option with arrow keys and clicks to select", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <CommandPalette
        defaultOpen
        commands={commands}
        onSelect={onSelect}
        enableShortcut={false}
      />
    )

    const input = screen.getByRole("combobox")
    expect(input.className).toContain("focus-visible:shadow-focus-ring")
    expect(input.className).not.toContain("focus-visible:shadow-none")
    expect(input.getAttribute("aria-controls")).toBe(
      screen.getByRole("listbox", { name: "Commands" }).id
    )
    expect(input).toHaveAttribute("aria-expanded", "true")
    const first = screen.getByRole("option", { name: /Getting Started/ })
    expect(input).toHaveAttribute("aria-activedescendant", first.id)

    const originalScroll = HTMLElement.prototype.scrollIntoView
    const scrollSpy = vi.fn()
    HTMLElement.prototype.scrollIntoView = scrollSpy
    await waitFor(() => expect(input).toHaveFocus())
    await user.keyboard("{ArrowDown}")
    const second = screen.getByRole("option", {
      name: /Keyboard shortcuts/,
    })
    expect(second).toHaveAttribute("aria-selected", "true")
    expect(input).toHaveAttribute("aria-activedescendant", second.id)
    expect(scrollSpy).toHaveBeenCalled()
    await user.keyboard("{ArrowUp}")
    expect(first).toHaveAttribute("aria-selected", "true")
    expect(input).toHaveAttribute("aria-activedescendant", first.id)
    if (originalScroll) {
      HTMLElement.prototype.scrollIntoView = originalScroll
    } else {
      delete (HTMLElement.prototype as { scrollIntoView?: unknown })
        .scrollIntoView
    }

    await user.click(screen.getByRole("option", { name: /Site settings/ }))
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: "site" })
    )
  })

  it("shows an empty state and opens with the keyboard shortcut", async () => {
    const user = userEvent.setup()
    render(
      <CommandPalette
        commands={commands}
        emptyLabel="Nothing here"
      />
    )

    await user.keyboard("{Meta>}k{/Meta}")
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    await user.type(screen.getByRole("combobox"), "zzz")
    expect(screen.getByText("Nothing here")).toBeInTheDocument()

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })
})
