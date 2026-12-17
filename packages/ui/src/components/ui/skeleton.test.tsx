import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Skeleton } from "./skeleton"

describe("Skeleton", () => {
  it("renders a hidden shimmer block", () => {
    const { container } = render(<Skeleton className="h-4 w-32" />)
    const skeleton = container.firstElementChild!
    expect(skeleton).toHaveAttribute("aria-hidden", "true")
    expect(skeleton).toHaveAttribute("data-component-item", "skeleton")
    expect(skeleton).toHaveAttribute("data-slot", "skeleton")
    expect(skeleton.className).toContain("rounded-box-4")
    expect(skeleton.className).toContain("bg-surface-special-gray")
    expect(skeleton.className).toContain("after:animate-skeleton-shimmer")
    expect(skeleton.className).toContain("h-4")
    expect(skeleton.className).toContain("w-32")
  })

  it("removes the shimmer for variant=static", () => {
    const { container } = render(<Skeleton className="h-4 w-32" variant="static" />)
    const skeleton = container.firstElementChild!
    expect(skeleton).toHaveAttribute("data-variant", "static")
    expect(skeleton.className).not.toContain("after:animate-skeleton-shimmer")
  })

  it("lets className override the default radius", () => {
    const { container } = render(<Skeleton className="size-8 rounded-full" />)
    expect(container.firstElementChild!.className).toContain("rounded-full")
    expect(container.firstElementChild!.className).not.toContain("rounded-box-4")
  })
})
