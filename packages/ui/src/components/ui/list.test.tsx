import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { List, ListItem, ListMarker } from "./list"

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
    expect(list).toHaveAttribute("data-marker", "dot")
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
    expect(screen.getAllByRole("listitem")[0]).toHaveAttribute(
      "data-slot",
      "list-item"
    )
  })

  it("renders a numbered ordered list with start", () => {
    render(
      <List marker="number" start={3}>
        <ListItem>Install dependencies</ListItem>
        <ListItem>Run the build</ListItem>
      </List>
    )

    const list = screen.getByRole("list")
    expect(list.tagName).toBe("OL")
    expect(list).toHaveAttribute("data-marker", "number")
    expect(list).toHaveAttribute("start", "3")
    expect(list).toHaveStyle({ counterReset: "mentha-list 2" })
  })

  it("renders boxed numbers and custom markers", () => {
    render(
      <List aria-label="Requirements" marker="box" start={4}>
        <ListItem>Published site</ListItem>
        <ListItem>
          <ListMarker>★</ListMarker>
          Custom marker
        </ListItem>
      </List>
    )

    const list = screen.getByRole("list", { name: "Requirements" })
    expect(list).toHaveAttribute("data-marker", "box")
    expect(screen.getByText("★")).toHaveAttribute(
      "data-component-item",
      "list-marker"
    )
  })
})
