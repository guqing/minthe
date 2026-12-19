import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import {
  Mermaid,
  MermaidActions,
  MermaidCanvas,
  MermaidDialogCanvas,
  MermaidDialogClose,
  MermaidDialogHeader,
  MermaidDialogRoot,
  MermaidDialogTitle,
  MermaidDialogToolbar,
  MermaidDialogZoom,
  MermaidDialogZoomLevel,
  MermaidError,
  MermaidErrorMessage,
  MermaidExpand,
  MermaidHeader,
  MermaidLabel,
  MermaidTitle,
  MermaidZoomIn,
  MermaidZoomOut,
} from "./mermaid"

const peleMock = vi.hoisted(() => ({
  render: vi.fn(),
}))

vi.mock("pele", () => ({ render: peleMock.render }))

const source = "graph TD\n  A[Start] --> B[End]"

function Demo() {
  return (
    <Mermaid source={source}>
      <MermaidHeader>
        <MermaidTitle>Release flow</MermaidTitle>
        <MermaidActions>
          <MermaidZoomOut>
            <MermaidLabel>Zoom out</MermaidLabel>
          </MermaidZoomOut>
          <MermaidZoomIn>
            <MermaidLabel>Zoom in</MermaidLabel>
          </MermaidZoomIn>
          <MermaidExpand>
            <MermaidLabel>Open full screen</MermaidLabel>
          </MermaidExpand>
        </MermaidActions>
      </MermaidHeader>
      <MermaidCanvas aria-label="Release flow" />
      <MermaidError>
        This diagram could not be rendered.
        <MermaidErrorMessage />
      </MermaidError>
      <MermaidDialogRoot>
        <MermaidDialogHeader>
          <MermaidDialogTitle>Release flow</MermaidDialogTitle>
          <MermaidDialogClose>
            <MermaidLabel>Close</MermaidLabel>
          </MermaidDialogClose>
        </MermaidDialogHeader>
        <MermaidDialogCanvas aria-label="Release flow">
          <MermaidDialogToolbar>
            <MermaidDialogZoom>
              <MermaidDialogZoomLevel />
            </MermaidDialogZoom>
          </MermaidDialogToolbar>
        </MermaidDialogCanvas>
      </MermaidDialogRoot>
    </Mermaid>
  )
}

beforeEach(() => {
  peleMock.render.mockReset()
  peleMock.render.mockReturnValue({
    svg: '<svg viewBox="0 0 100 40" role="img"><text>Start</text></svg>',
    width: 100,
    height: 40,
    type: "flowchart",
  })
})

describe("Mermaid", () => {
  it("renders the source into a named card and canvas", async () => {
    const { container } = render(<Demo />)

    expect(screen.getByText("Release flow")).toHaveAttribute(
      "data-slot",
      "mermaid-title"
    )
    await waitFor(() => expect(peleMock.render).toHaveBeenCalled())
    await waitFor(() =>
      expect(
        container.querySelector('[data-component-item="mermaid-stage"] svg')
      ).toBeInTheDocument()
    )
    expect(
      screen.getByRole("group", { name: "Release flow" })
    ).toHaveAttribute("data-slot", "mermaid-canvas")
    expect(peleMock.render).toHaveBeenCalledWith(
      source,
      expect.objectContaining({ fontSize: 13 })
    )
  })

  it("zooms the card in and out", async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo />)
    await waitFor(() =>
      expect(
        container.querySelector('[data-component-item="mermaid-stage"]')
      ).toBeInTheDocument()
    )

    const stage = container.querySelector(
      '[data-component-item="mermaid-stage"]'
    ) as HTMLElement
    expect(stage.style.scale).toBe("1")
    const initialTranslate = stage.style.translate
    expect(initialTranslate).toBeTruthy()

    await user.click(screen.getByRole("button", { name: "Zoom in" }))
    expect(stage.style.scale).toBe("1.25")
    expect(stage.style.translate).toBe(initialTranslate)
    await user.click(screen.getByRole("button", { name: "Zoom out" }))
    expect(stage.style.scale).toBe("1")
  })

  it("opens the full-screen dialog and closes it", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    await waitFor(() =>
      expect(
        document.querySelector('[data-component-item="mermaid-stage"]')
      ).toBeInTheDocument()
    )

    await user.click(
      screen.getByRole("button", { name: "Open full screen" })
    )
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    expect(screen.getByText("100%")).toHaveAttribute(
      "data-component-item",
      "mermaid-zoom-level"
    )

    await user.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("shows the error and disables the buttons when rendering fails", async () => {
    peleMock.render.mockImplementationOnce(() => {
      throw new Error("bad diagram")
    })
    render(<Demo />)

    await waitFor(() =>
      expect(
        document.querySelector('[data-component-item="mermaid-error"]')
      ).toBeInTheDocument()
    )
    expect(screen.getByRole("alert")).toHaveTextContent(
      "This diagram could not be rendered."
    )
    expect(screen.getByText("bad diagram")).toHaveAttribute(
      "data-slot",
      "mermaid-error-message"
    )
    expect(screen.getByRole("button", { name: "Zoom in" })).toBeDisabled()
    expect(
      screen.queryByRole("group", { name: "Release flow" })
    ).not.toBeInTheDocument()
  })
})
