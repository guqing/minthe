import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { List, ListItem } from "./list"

describe("List", () => {
  it("renders a bulleted unordered list by default", () => {
    render(
      <List>
        <ListItem>Local preview</ListItem>
        <ListItem>Custom domain</ListItem>
      </List>
    )

    const list = screen.getByRole("list")
    expect(list.tagName).toBe("UL")
    expect(list).toHaveAttribute("data-slot", "list")
    expect(list).toHaveAttribute("data-variant", "bullet")
    expect(list).toHaveClass("list-disc")
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
  })

  it("renders a numbered ordered list", () => {
    render(
      <List variant="numbered" start={3}>
        <ListItem>Install dependencies</ListItem>
        <ListItem>Run the build</ListItem>
      </List>
    )

    const list = screen.getByRole("list")
    expect(list.tagName).toBe("OL")
    expect(list).toHaveAttribute("data-variant", "numbered")
    expect(list).toHaveClass("list-decimal")
    expect(list).toHaveAttribute("start", "3")
  })

  it("renders a checked list with CSS markers", () => {
    render(
      <List variant="checked" aria-label="Requirements">
        <ListItem>Published site</ListItem>
        <ListItem>Custom domain</ListItem>
      </List>
    )

    const list = screen.getByRole("list", { name: "Requirements" })
    expect(list.tagName).toBe("UL")
    expect(list).toHaveAttribute("data-variant", "checked")
    expect(list).toHaveClass("list-none")
    expect(list.className).toContain("before:bg-brand")
    expect(screen.getAllByRole("listitem")[0]).toHaveAttribute(
      "data-slot",
      "list-item"
    )
  })
})
