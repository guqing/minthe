import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "./button"
import { ButtonGroup } from "./button-group"

describe("ButtonGroup", () => {
  it("renders a div with button-group hooks and seam classes", () => {
    const { container } = render(
      <ButtonGroup aria-label="Publish actions" role="group">
        <Button variant="secondary" size="base">
          Previous
        </Button>
        <Button variant="secondary" size="base">
          Next
        </Button>
      </ButtonGroup>
    )

    const group = screen.getByRole("group", { name: "Publish actions" })
    expect(group.tagName).toBe("DIV")
    expect(group).toHaveAttribute("data-slot", "button-group")
    expect(group).toHaveAttribute("data-component", "button-group")
    expect(group).toHaveAttribute("data-component-item", "button-group")
    const classes = group.className
    expect(classes).toContain("relative")
    expect(classes).toContain("w-fit")
    expect(classes).toContain("items-stretch")
    expect(classes).toContain("rounded-6")
    expect(classes).toContain("rounded-s-none")
    expect(classes).toContain("rounded-e-none")
    expect(classes).toContain("before:w-(--hairline)")
    expect(classes).toContain("has-[>[data-variant=brand]]:after:shadow-weak-brand")
    expect(container.querySelectorAll("button")).toHaveLength(2)
  })

  it("keeps every control reachable and clickable", async () => {
    const user = userEvent.setup()
    const onPublish = vi.fn()

    render(
      <ButtonGroup>
        <Button variant="primary" size="base">
          Publish
        </Button>
        <Button
          aria-label="More publish options"
          iconLeft={<svg />}
          shape="square"
          size="base"
          variant="primary"
        />
      </ButtonGroup>
    )

    const publish = screen.getByRole("button", { name: "Publish" })
    const more = screen.getByRole("button", { name: "More publish options" })
    publish.addEventListener("click", onPublish)

    await user.tab()
    expect(publish).toHaveFocus()
    await user.tab()
    expect(more).toHaveFocus()

    await user.click(publish)
    expect(onPublish).toHaveBeenCalledOnce()
  })

  it("forwards className and data attributes", () => {
    render(
      <ButtonGroup className="mt-2" data-testid="group">
        <Button variant="ghost" size="small">
          Undo
        </Button>
      </ButtonGroup>
    )

    const group = screen.getByTestId("group")
    expect(group).toHaveClass("mt-2")
  })
})
