import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { Mermaid } from "./mermaid"

const mermaidMock = vi.hoisted(() => ({
  initialize: vi.fn(),
  render: vi.fn(),
}))

vi.mock("mermaid", () => ({ default: mermaidMock }))

const sampleCode = "graph TD\n  A[Start] --> B[End]"

beforeEach(() => {
  mermaidMock.initialize.mockReset()
  mermaidMock.render.mockReset()
  mermaidMock.render.mockResolvedValue({
    svg: '<svg viewBox="0 0 100 40" role="img"><text>Start</text></svg>',
  })
})

describe("Mermaid", () => {
  it("shows the source fallback before the diagram renders", () => {
    render(<Mermaid code={sampleCode} title="Flow" />)

    expect(screen.getByText("Flow")).toBeInTheDocument()
    const source = document.querySelector('[data-slot="mermaid-source"]')
    expect(source).toHaveTextContent("graph TD")
    expect(
      document.querySelector('[data-slot="mermaid"]')
    ).toHaveAttribute("data-state", "pending")
  })

  it("renders the diagram with the mermaid library", async () => {
    const { container } = render(<Mermaid code={sampleCode} title="Flow" />)

    await waitFor(() =>
      expect(
        container.querySelector('[data-slot="mermaid"]')
      ).toHaveAttribute("data-state", "ready")
    )
    expect(mermaidMock.initialize).toHaveBeenCalled()
    expect(mermaidMock.render).toHaveBeenCalled()
    expect(
      container.querySelector('[data-slot="mermaid-diagram"] svg')
    ).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="mermaid-source"]')
    ).not.toBeInTheDocument()
  })

  it("zooms and resets the diagram", async () => {
    const user = userEvent.setup()
    const { container } = render(<Mermaid code={sampleCode} />)

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Zoom in" })).toBeInTheDocument()
    )

    const label = container.querySelector('[data-slot="mermaid-zoom-label"]')
    expect(label).toHaveTextContent("100%")

    await user.click(screen.getByRole("button", { name: "Zoom in" }))
    expect(label).toHaveTextContent("125%")
    expect(
      container.querySelector('[data-slot="mermaid-diagram"]')
    ).toHaveStyle({ transform: "scale(1.25)" })

    await user.click(screen.getByRole("button", { name: "Zoom out" }))
    expect(label).toHaveTextContent("100%")

    await user.click(screen.getByRole("button", { name: "Zoom out" }))
    expect(label).toHaveTextContent("75%")
    await user.click(screen.getByRole("button", { name: "Reset zoom" }))
    expect(label).toHaveTextContent("100%")
  })

  it("opens a fullscreen dialog with the diagram", async () => {
    const user = userEvent.setup()
    render(<Mermaid code={sampleCode} title="Flow" />)

    const fullscreen = await screen.findByRole("button", {
      name: "Fullscreen",
    })
    await user.click(fullscreen)

    const dialog = await screen.findByRole("dialog")
    expect(dialog).toBeInTheDocument()
    expect(
      dialog.querySelector('[data-slot="mermaid-fullscreen-diagram"] svg')
    ).toBeInTheDocument()
    expect(
      document.querySelectorAll('[data-slot="mermaid-diagram"]')
    ).toHaveLength(0)
    expect(
      document.querySelectorAll('[data-slot="mermaid-fullscreen-diagram"] svg')
    ).toHaveLength(1)

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("falls back to source when rendering fails", async () => {
    const user = userEvent.setup()
    mermaidMock.render.mockRejectedValueOnce(new Error("bad diagram"))
    const onRenderError = vi.fn()
    render(
      <Mermaid code={sampleCode} title="Broken" onRenderError={onRenderError} />
    )

    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="mermaid"]')
      ).toHaveAttribute("data-state", "error")
    )
    expect(
      document.querySelector('[data-slot="mermaid-source"]')
    ).toHaveTextContent("graph TD")
    expect(
      screen.getByText(/Unable to render diagram/)
    ).toBeInTheDocument()
    expect(onRenderError).toHaveBeenCalledWith(expect.any(Error))
    expect(
      screen.queryByRole("button", { name: "Zoom in" })
    ).not.toBeInTheDocument()
    await user.keyboard("{Escape}")
  })
})
