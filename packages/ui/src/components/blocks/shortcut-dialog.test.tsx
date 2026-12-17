import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Button } from "@/components/ui/button"
import { ShortcutDialog } from "./shortcut-dialog"

describe("ShortcutDialog", () => {
  it("opens from a trigger and shows the four shortcut sections", async () => {
    const user = userEvent.setup()
    render(
      <ShortcutDialog
        trigger={<Button variant="secondary" size="base">Shortcuts</Button>}
        enableShortcut={false}
      />
    )

    await user.click(screen.getByRole("button", { name: "Shortcuts" }))
    expect(await screen.findByRole("dialog")).toBeInTheDocument()

    for (const title of ["General", "Sidebar", "Editor", "Formatting"]) {
      expect(
        screen.getByRole("heading", { name: title })
      ).toBeInTheDocument()
    }
    expect(screen.getByText("Bold")).toBeInTheDocument()
    expect(screen.getAllByText("⌘").length).toBeGreaterThan(0)
  })

  it("filters shortcuts by label and key", async () => {
    const user = userEvent.setup()
    render(<ShortcutDialog defaultOpen enableShortcut={false} />)

    const search = screen.getByRole("textbox", { name: "Search shortcuts" })
    await user.type(search, "bold")
    expect(screen.getByText("Bold")).toBeInTheDocument()
    expect(screen.queryByText("Open search")).not.toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "Formatting" })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("heading", { name: "General" })
    ).not.toBeInTheDocument()

    await user.clear(search)
    await user.type(search, "⌘ K")
    expect(screen.getByText("Open search")).toBeInTheDocument()

    await user.clear(search)
    await user.type(search, "zzz")
    expect(screen.getByText("No shortcuts found")).toBeInTheDocument()
  })

  it("opens with the question mark key and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<ShortcutDialog />)

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    await user.keyboard("?")
    expect(await screen.findByRole("dialog")).toBeInTheDocument()

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })
})
