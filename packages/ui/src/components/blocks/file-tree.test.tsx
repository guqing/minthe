import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { FileTree, type FileTreeItem } from "./file-tree"

const items: FileTreeItem[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    children: [
      { id: "introduction", label: "Introduction" },
      { id: "quickstart", label: "Quickstart" },
    ],
  },
  {
    id: "guides",
    label: "Guides",
    defaultOpen: false,
    children: [{ id: "components", label: "Components" }],
  },
]

describe("FileTree", () => {
  it("renders a 280px sidebar with folders open by default", () => {
    render(<FileTree items={items} />)

    const aside = document.querySelector('[data-slot="file-tree"]')
    expect(aside).toBeInTheDocument()
    expect(aside?.className).toContain("w-70")
    expect(aside?.className).toContain("bg-sidebar")

    expect(
      screen.getByRole("button", { name: "Introduction" })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Components" })
    ).not.toBeInTheDocument()
  })

  it("collapses and re-expands the sidebar", async () => {
    const user = userEvent.setup()
    render(<FileTree items={items} />)

    const collapse = screen.getByRole("button", { name: "Collapse sidebar" })
    const controls = collapse.getAttribute("aria-controls")
    expect(controls).toBeTruthy()
    expect(document.getElementById(controls ?? "")).toBeInTheDocument()

    await user.click(collapse)
    expect(
      screen.queryByRole("button", { name: "Introduction" })
    ).not.toBeInTheDocument()

    const expand = screen.getByRole("button", { name: "Expand sidebar" })
    expect(expand).not.toHaveAttribute("aria-controls")
    await user.click(expand)
    expect(
      screen.getByRole("button", { name: "Introduction" })
    ).toBeInTheDocument()
  })

  it("makes the first row tabbable when nothing is selected", () => {
    render(<FileTree items={items} />)

    expect(
      screen.getByRole("button", { name: "Getting Started" })
    ).toHaveAttribute("tabindex", "0")
    expect(screen.getByRole("button", { name: "Introduction" })).toHaveAttribute(
      "tabindex",
      "-1"
    )
  })

  it("toggles folders and selects a file", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<FileTree items={items} onSelect={onSelect} />)

    await user.click(screen.getByRole("button", { name: "Getting Started" }))
    expect(
      screen.queryByRole("button", { name: "Introduction" })
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Getting Started" }))
    await user.click(screen.getByRole("button", { name: "Introduction" }))
    expect(onSelect).toHaveBeenCalledWith(items[0]?.children?.[0])
  })

  it("runs hover add and more actions without selecting the row", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onAdd = vi.fn()
    const onMore = vi.fn()
    render(
      <FileTree
        items={items}
        onSelect={onSelect}
        onAdd={onAdd}
        onMore={onMore}
      />
    )

    await user.click(
      screen.getByRole("button", { name: "Add to Getting Started" })
    )
    expect(onAdd).toHaveBeenCalledWith(
      expect.objectContaining({ id: "getting-started" })
    )

    await user.click(
      screen.getByRole("button", { name: "More actions for Introduction" })
    )
    expect(onMore).toHaveBeenCalledWith(
      expect.objectContaining({ id: "introduction" })
    )
    expect(onSelect).not.toHaveBeenCalled()
  })

  it("keeps row actions outside the row trigger and keyboard reachable", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<FileTree items={items} onAdd={onAdd} onMore={() => undefined} />)

    const row = screen.getByRole("button", { name: "Getting Started" })
    expect(row.querySelector("button, [role='button']")).toBeNull()
    expect(document.querySelectorAll("button button")).toHaveLength(0)
    expect(row.className).not.toContain("text-body")
    expect(row.className).not.toContain("rounded-sm")
    const wrapper = row.closest('[data-slot="file-tree-row-wrapper"]')
    expect(wrapper).toHaveClass("group/row")
    expect(
      wrapper?.querySelector('[data-slot="file-tree-row-actions"]')
    ).toBeInTheDocument()

    const add = screen.getByRole("button", {
      name: "Add to Getting Started",
    })
    expect(add).toHaveAttribute("tabindex", "0")

    row.focus()
    await user.tab()
    expect(add).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(onAdd).toHaveBeenCalledWith(
      expect.objectContaining({ id: "getting-started" })
    )
  })
})
