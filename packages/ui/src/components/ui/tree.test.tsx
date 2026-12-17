import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Tree, type TreeItem } from "./tree"

const items: TreeItem[] = [
  {
    id: "start",
    label: "Getting Started",
    defaultOpen: true,
    children: [{ id: "introduction", label: "Introduction" }],
  },
  {
    id: "writing",
    label: "Writing",
    children: [{ id: "components", label: "Components" }],
  },
]

describe("Tree", () => {
  it("expands and collapses folders", async () => {
    const user = userEvent.setup()
    render(<Tree items={items} defaultSelectedId="introduction" />)

    expect(
      screen.getByRole("button", { name: "Getting Started" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Introduction" })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Components" })
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Writing" }))
    expect(
      await screen.findByRole("button", { name: "Components" })
    ).toBeInTheDocument()
  })

  it("selects a file row", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<Tree items={items} onSelect={onSelect} />)

    await user.click(screen.getByRole("button", { name: "Introduction" }))
    expect(onSelect).toHaveBeenCalledWith(items[0].children?.[0])
  })
})
