import { DirectionProvider } from "@base-ui/react/direction-provider"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "./button"
import { ButtonGroup } from "./button-group"

describe("ButtonGroup", () => {
  it("exposes group semantics and joins sibling buttons", () => {
    const { container } = render(
      <ButtonGroup aria-label="Publish actions">
        <Button variant="secondary" size="base">
          Preview
        </Button>
        <Button variant="primary" size="base">
          Publish
        </Button>
      </ButtonGroup>
    )

    const group = screen.getByRole("group", { name: "Publish actions" })
    expect(group).toHaveAttribute("data-slot", "button-group")
    expect(group).toHaveAttribute("data-component", "button-group")
    expect(group).toHaveAttribute("data-orientation", "horizontal")
    expect(container.querySelector('[data-orientation="horizontal"]')).toBe(group)
    expect(group.className).toContain("[&>*:not(:first-child)]:[margin-inline-start:-1px]")
    expect(group.className).toContain("[&>*:first-child]:rounded-s-md")
    expect(group.className).toContain("[&>*:last-child]:rounded-e-md")
  })

  it("switches to vertical seams when orientation is vertical", () => {
    render(
      <ButtonGroup orientation="vertical" aria-label="Sort order">
        <Button variant="secondary" size="base">
          Newest
        </Button>
        <Button variant="secondary" size="base">
          Oldest
        </Button>
      </ButtonGroup>
    )

    const group = screen.getByRole("group", { name: "Sort order" })
    expect(group).toHaveAttribute("data-orientation", "vertical")
    expect(group.className).toContain("flex-col")
    expect(group.className).toContain("[margin-block-start:-1px]")
  })

  it("keeps every control reachable and clickable", async () => {
    const user = userEvent.setup()
    const onPublish = vi.fn()
    const onPreview = vi.fn()

    render(
      <ButtonGroup aria-label="Publish actions">
        <Button variant="secondary" size="base" onClick={onPreview}>
          Preview
        </Button>
        <Button variant="primary" size="base" onClick={onPublish}>
          Publish
        </Button>
      </ButtonGroup>
    )

    const preview = screen.getByRole("button", { name: "Preview" })
    const publish = screen.getByRole("button", { name: "Publish" })

    await user.tab()
    expect(preview).toHaveFocus()
    await user.tab()
    expect(publish).toHaveFocus()

    await user.click(preview)
    await user.click(publish)
    expect(onPreview).toHaveBeenCalledOnce()
    expect(onPublish).toHaveBeenCalledOnce()
  })

  it("renders other elements through render and preserves the role", () => {
    render(
      <ButtonGroup
        aria-label="Layout"
        render={<nav aria-label="Editor actions" />}
      >
        <Button variant="secondary" size="base" render={<a href="/docs" />} nativeButton={false}>
          Docs
        </Button>
      </ButtonGroup>
    )

    const nav = screen.getByRole("navigation", { name: "Editor actions" })
    expect(nav).toHaveAttribute("data-slot", "button-group")
    expect(nav).toHaveAttribute("data-orientation", "horizontal")
    expect(nav.querySelector("a")).toHaveAttribute("href", "/docs")
  })

  it("uses logical start and end rounding so it works in RTL", () => {
    render(
      <DirectionProvider direction="rtl">
        <ButtonGroup aria-label="Publish actions">
          <Button variant="secondary" size="base">
            Preview
          </Button>
          <Button variant="primary" size="base">
            Publish
          </Button>
        </ButtonGroup>
      </DirectionProvider>
    )

    const group = screen.getByRole("group", { name: "Publish actions" })
    expect(group.className).toContain("[&>*:first-child]:rounded-s-md")
    expect(group.className).toContain("[&>*:last-child]:rounded-e-md")
    expect(group.className).not.toContain("rounded-l-md")
    expect(group.className).not.toContain("rounded-r-md")
    expect(group.className).toContain("[margin-inline-start:-1px")
    expect(group).toHaveAttribute("data-orientation", "horizontal")
  })

  it("allows an explicit aria role override", () => {
    render(
      <ButtonGroup role="toolbar" aria-label="Editor actions">
        <Button variant="ghost" size="small">
          Undo
        </Button>
      </ButtonGroup>
    )

    expect(
      screen.getByRole("toolbar", { name: "Editor actions" })
    ).toBeInTheDocument()
  })
})
