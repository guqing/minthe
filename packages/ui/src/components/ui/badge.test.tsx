import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Badge } from "./badge"

describe("Badge", () => {
  it("renders a 13px labeled chip with the label hook", () => {
    render(<Badge size="base">Draft</Badge>)

    const badge = screen.getByText("Draft").closest("[data-component-item=badge]")!
    expect(badge).toHaveAttribute("data-slot", "badge")
    expect(badge.className).toContain("text-13-bold")
    expect(badge.className).toContain("rounded-4")
    expect(badge.className).toContain("px-1.5")
    expect(badge.className).toContain("py-1")
    expect(
      badge.querySelector('[data-component-item="badge-label"]')
    ).toHaveTextContent("Draft")
  })

  it("defaults alert colors to a tinted chip with the built-in icon", () => {
    const { container } = render(
      <Badge color="success" size="base">
        Passed
      </Badge>
    )

    const badge = container.querySelector("[data-component-item=badge]")!
    expect(badge.className).toContain("bg-surface-alert-success")
    expect(badge.querySelector("svg")).toBeInTheDocument()
  })

  it("renders type=default as a neutral sunken chip", () => {
    const { container } = render(
      <Badge color="warning" size="base" type="default">
        Needs review
      </Badge>
    )

    const badge = container.querySelector("[data-component-item=badge]")!
    expect(badge.className).toContain("bg-surface-main-surface-sunken-1")
    expect(badge.className).toContain("text-text-main-base")
    expect(badge.className).toContain("[&_svg]:text-icon-alert-warning")
  })

  it("renders palette colors with type=color and no icon by default", () => {
    const { container } = render(
      <Badge color="violet" size="base" type="color">
        main
      </Badge>
    )

    const badge = container.querySelector("[data-component-item=badge]")!
    expect(badge.className).toContain("bg-surface-special-violet")
    expect(badge.className).toContain("text-text-special-violet")
    expect(badge.querySelector("svg")).not.toBeInTheDocument()
  })

  it("removes the built-in icon with icon={null}", () => {
    const { container } = render(
      <Badge color="success" icon={null} size="base">
        Passed
      </Badge>
    )

    expect(container.querySelector("svg")).not.toBeInTheDocument()
  })

  it("renders a custom icon bare and sizes it", () => {
    const { container } = render(
      <Badge color="info" icon={<svg data-testid="spinner" />} size="base">
        Deploying…
      </Badge>
    )

    expect(screen.getByTestId("spinner")).toBeInTheDocument()
    const badge = container.querySelector("[data-component-item=badge]")!
    expect(badge.className).toContain("[&_svg]:size-4")
    expect(badge.className).toContain(
      "[--spinner-arc:var(--text-alert-info)]"
    )
  })

  it("turns an icon-only badge into role=img with a padded square shape", () => {
    const { container } = render(
      <Badge aria-label="Passed" color="success" size="base" />
    )

    const badge = container.querySelector("[data-component-item=badge]")!
    expect(badge).toHaveAttribute("role", "img")
    expect(badge).toHaveAttribute("aria-label", "Passed")
    expect(badge.className).toContain("p-1.5")
    expect(
      badge.querySelector('[data-component-item="badge-label"]')
    ).not.toBeInTheDocument()
  })

  it("renders size=inline as inline-block with the inline recipe", () => {
    render(
      <Badge color="success" size="inline">
        Passed
      </Badge>
    )

    const badge = screen.getByText("Passed").closest("[data-component-item=badge]")!
    expect(badge.className).toContain("inline-block")
    expect(badge.className).toContain("px-1")
    expect(badge.className).toContain("py-px")
  })
})
