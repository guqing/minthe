import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Highlight } from "./highlight"

describe("Highlight", () => {
  it("renders an inline span with Folium hooks", () => {
    render(<Highlight>made with Mentha</Highlight>)

    const mark = screen.getByText("made with Mentha")
    expect(mark.tagName).toBe("SPAN")
    expect(mark).toHaveAttribute("data-component-item", "highlight")
    expect(mark).toHaveAttribute("data-folium-inline", "")
    expect(mark).not.toHaveAttribute("data-color")
    expect(mark).not.toHaveAttribute("data-background")
  })

  it("maps color and background to Mintlify palette classes", () => {
    render(
      <div>
        <Highlight color="red">Never commit secrets</Highlight>
        <Highlight background="orange">Preview branches</Highlight>
        <Highlight color="violet" background="gray">
          Search hit
        </Highlight>
      </div>
    )

    expect(screen.getByText("Never commit secrets")).toHaveClass(
      "text-red-11",
      "bg-transparent"
    )
    expect(screen.getByText("Preview branches")).toHaveClass(
      "bg-orange-3",
      "text-inherit"
    )
    expect(screen.getByText("Search hit")).toHaveClass(
      "text-violet-11",
      "bg-surface-special-gray"
    )
    expect(screen.getByText("Search hit")).toHaveAttribute(
      "data-color",
      "violet"
    )
    expect(screen.getByText("Search hit")).toHaveAttribute(
      "data-background",
      "gray"
    )
  })

  it("renders the requested element and merges classes", () => {
    render(
      <Highlight
        className="custom"
        id="term"
        render={<mark data-testid="mark" />}
        title="Definition"
      >
        Term
      </Highlight>
    )

    const mark = screen.getByTestId("mark")
    expect(mark.tagName).toBe("MARK")
    expect(mark).toHaveClass("custom")
    expect(mark).toHaveAttribute("data-component-item", "highlight")
    expect(mark).toHaveAttribute("id", "term")
    expect(mark).toHaveAttribute("title", "Definition")
    expect(mark).toHaveTextContent("Term")
  })

  it("supports every documented color and background", () => {
    const { container } = render(
      <div>
        {(["red", "orange", "green", "blue", "violet", "plum"] as const).map(
          (color) => (
            <Highlight background={color} color={color} key={color}>
              {color}
            </Highlight>
          )
        )}
      </div>
    )
    expect(
      container.querySelectorAll('[data-component-item="highlight"]')
    ).toHaveLength(6)
    for (const color of ["red", "orange", "green", "blue", "violet", "plum"]) {
      expect(screen.getByText(color)).toHaveClass(`text-${color}-11`)
      expect(screen.getByText(color)).toHaveClass(`bg-${color}-3`)
    }
  })
})
