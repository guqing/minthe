import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { ColorPalette, ColorSwatch, type ColorPaletteItem } from "./color-palette"

const COLORS: ColorPaletteItem[] = [
  {
    name: "Brand",
    value: "var(--brand)",
    description: "Primary actions",
  },
  {
    name: "Success",
    value: "var(--success)",
    color: "oklch(0.7 0.12 160)",
    description: "Positive states",
  },
]

describe("ColorPalette", () => {
  it("renders compact filled grid tiles with name and value", () => {
    render(<ColorPalette colors={COLORS} title="Tokens" />)

    const palette = document.querySelector('[data-slot="color-palette"]')
    expect(palette).toHaveAttribute("data-layout", "grid")
    expect(screen.getByText("Tokens")).toHaveAttribute(
      "data-slot",
      "color-palette-title"
    )

    const swatches = document.querySelectorAll('[data-slot="color-swatch"]')
    expect(swatches).toHaveLength(2)
    expect(screen.getByText("Brand")).toHaveAttribute(
      "data-slot",
      "color-swatch-name"
    )
    expect(screen.getByText("var(--brand)")).toHaveAttribute(
      "data-slot",
      "color-swatch-value"
    )
    const chips = document.querySelectorAll<HTMLElement>(
      '[data-slot="color-swatch-chip"]'
    )
    expect(chips[0].style.backgroundColor).toBe("var(--brand)")
  })

  it("renders a titled rows table with swatch chips", () => {
    render(
      <ColorPalette
        colors={COLORS}
        layout="rows"
        title="Mentha tokens"
        description="Semantic aliases"
      />
    )

    const table = screen.getByRole("table")
    expect(table).toHaveAttribute("data-slot", "color-palette-table")
    expect(screen.getByText("Mentha tokens")).toBeInTheDocument()
    expect(screen.getByText("Semantic aliases")).toBeInTheDocument()
    expect(screen.getByRole("columnheader", { name: "Name" })).toBeInTheDocument()
    expect(screen.getByRole("columnheader", { name: "Value" })).toBeInTheDocument()
    expect(screen.getByRole("columnheader", { name: "Usage" })).toBeInTheDocument()
    expect(document.querySelectorAll('[data-slot="color-palette-row"]')).toHaveLength(2)
    expect(screen.getByText("Primary actions")).toBeInTheDocument()
  })

  it("exports a standalone fillable swatch", () => {
    render(
      <ColorSwatch
        name="Accent"
        value="var(--accent)"
        color="rgb(0 0 0 / 5%)"
      />
    )

    expect(document.querySelector('[data-slot="color-swatch-chip"]')).toHaveStyle({
      backgroundColor: "rgb(0 0 0 / 5%)",
    })
  })
})
