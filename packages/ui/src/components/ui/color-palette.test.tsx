import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  ColorPalette,
  ColorPaletteItem,
  ColorPaletteItems,
  ColorPaletteName,
  ColorPaletteRow,
  ColorPaletteTitle,
  ColorPaletteValue,
} from "./color-palette"

describe("ColorPalette", () => {
  it("renders compact tiles with names, values and computed ink", () => {
    const { container } = render(
      <ColorPalette>
        <ColorPaletteItems>
          <ColorPaletteItem color="#0000FF">
            <ColorPaletteName>Blue</ColorPaletteName>
            <ColorPaletteValue>#0000FF</ColorPaletteValue>
          </ColorPaletteItem>
          <ColorPaletteItem color="#999999">
            <ColorPaletteName>Gray</ColorPaletteName>
            <ColorPaletteValue>#999999</ColorPaletteValue>
          </ColorPaletteItem>
        </ColorPaletteItems>
      </ColorPalette>
    )

    expect(container.querySelector('[data-component-item="color-palette"]'))
      .toHaveAttribute("data-variant", "compact")
    expect(screen.getByRole("list")).toHaveAttribute(
      "data-component-item",
      "color-palette-items"
    )
    const tiles = screen.getAllByRole("listitem")
    expect(tiles).toHaveLength(2)
    expect(tiles[0]).toHaveAttribute("data-needs-black", "")
    expect(tiles[0]).toHaveStyle({ "--color-palette-fill": "#0000FF" })
    expect(tiles[1]).not.toHaveAttribute("data-needs-black")
    expect(screen.getByText("Blue")).toHaveAttribute(
      "data-component-item",
      "color-palette-name"
    )
    expect(screen.getByText("#0000FF")).toHaveAttribute(
      "data-component-item",
      "color-palette-value"
    )
    expect(screen.getByText("#0000FF")).toHaveClass("font-mono")
  })

  it("forces dark text for unmeasurable colors and falls back to transparent", () => {
    const { container } = render(
      <ColorPaletteItems>
        <ColorPaletteItem color="transparent">
          <ColorPaletteName>Transparent</ColorPaletteName>
        </ColorPaletteItem>
      </ColorPaletteItems>
    )
    const tile = container.querySelector(
      '[data-component-item="color-palette-item"]'
    )
    expect(tile).toHaveAttribute("data-needs-black", "")
    expect(tile).toHaveStyle({ "--color-palette-fill": "transparent" })
  })

  it("renders the table variant with titles and rows", () => {
    const { container } = render(
      <ColorPalette variant="table">
        <ColorPaletteRow>
          <ColorPaletteTitle>Brand</ColorPaletteTitle>
          <ColorPaletteItems>
            <ColorPaletteItem color="rgb(59 130 246)">
              <ColorPaletteName>blue-500</ColorPaletteName>
              <ColorPaletteValue>rgb(59 130 246)</ColorPaletteValue>
            </ColorPaletteItem>
          </ColorPaletteItems>
        </ColorPaletteRow>
      </ColorPalette>
    )

    expect(container.querySelector('[data-component-item="color-palette"]'))
      .toHaveAttribute("data-variant", "table")
    expect(screen.getByText("Brand")).toHaveAttribute(
      "data-component-item",
      "color-palette-title"
    )
    expect(container.querySelector('[data-component-item="color-palette-row"]'))
      .toHaveClass("border-b")
    expect(screen.getByRole("listitem")).toHaveStyle({
      "--color-palette-fill": "rgb(59 130 246)",
    })
  })

  it("forwards native attributes and custom fills", () => {
    const { container } = render(
      <ColorPalette id="palette" aria-label="Brand colors">
        <ColorPaletteItems>
          <ColorPaletteItem
            color="var(--brand)"
            style={{ "--color-palette-fill": "red" } as React.CSSProperties}
          >
            <ColorPaletteName>Brand</ColorPaletteName>
          </ColorPaletteItem>
        </ColorPaletteItems>
      </ColorPalette>
    )
    expect(container.querySelector("#palette")).toHaveAttribute(
      "aria-label",
      "Brand colors"
    )
    expect(screen.getByRole("listitem")).toHaveStyle({
      "--color-palette-fill": "red",
    })
  })
})
