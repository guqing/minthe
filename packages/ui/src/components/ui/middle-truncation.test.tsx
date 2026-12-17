import { render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { MiddleTruncation } from "./middle-truncation"

const originalClientWidth = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  "clientWidth"
)

afterEach(() => {
  vi.restoreAllMocks()
  if (originalClientWidth) {
    Object.defineProperty(HTMLElement.prototype, "clientWidth", originalClientWidth)
  }
})

function mockWidth(width: number) {
  Object.defineProperty(HTMLElement.prototype, "clientWidth", {
    configurable: true,
    get: () => width,
  })
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    font: "",
    measureText: (text: string) => ({ width: text.length * 6 }),
  } as unknown as CanvasRenderingContext2D)
}

describe("MiddleTruncation", () => {
  it("keeps the full text in the DOM and marks the root", async () => {
    mockWidth(120)
    render(
      <MiddleTruncation>docs/components/middle-truncation</MiddleTruncation>
    )

    const root = document.querySelector('[data-slot="middle-truncation"]')
    await waitFor(() => expect(root).toHaveAttribute("data-measured"))
    await waitFor(() => expect(root).toHaveAttribute("data-truncated"))
    expect(root).toHaveTextContent("docs/components/middle-truncation")
    expect(root).toHaveClass("whitespace-nowrap")
  })

  it("reports truncation changes to the parent", async () => {
    mockWidth(120)
    const onTruncatedChange = vi.fn()
    render(
      <MiddleTruncation onTruncatedChange={onTruncatedChange}>
        a-very-long-identifier-that-needs-the-middle-removed
      </MiddleTruncation>
    )

    await waitFor(() => expect(onTruncatedChange).toHaveBeenCalledWith(true))
  })

  it("renders the script helper", () => {
    const { container } = render(
      <MiddleTruncation>short</MiddleTruncation>
    )
    expect(container.querySelector('[data-slot="middle-truncation"]')).toBeInTheDocument()
  })
})
