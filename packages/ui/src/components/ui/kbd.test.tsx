import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Kbd, KbdPlatformScript } from "./kbd"

describe("Kbd", () => {
  it("renders a single kbd with the key", () => {
    render(<Kbd>K</Kbd>)

    const kbd = screen.getByText("K").closest("kbd")!
    expect(kbd).toHaveAttribute("data-component-item", "kbd")
    expect(kbd).toHaveAttribute("data-slot", "kbd")
    expect(kbd).toHaveAttribute("dir", "ltr")
    expect(kbd.className).toContain("rounded-kbd")
  })

  it("renders modifier icons on Mac and words on Windows", () => {
    const { container } = render(
      <Kbd meta shift>
        P
      </Kbd>
    )

    const kbd = container.querySelector("kbd")!
    const macSymbols = kbd.querySelectorAll('[data-symbol][aria-label]')
    expect(macSymbols).toHaveLength(2)
    expect(macSymbols[0]).toHaveAttribute("aria-label", "Command")
    expect(macSymbols[1]).toHaveAttribute("aria-label", "Shift")
    const windowsWords = [...kbd.querySelectorAll(".win\\:inline")].map(
      (el) => el.textContent
    )
    expect(windowsWords).toContain("Ctrl")
    expect(windowsWords).toContain("Shift")
    expect(kbd.querySelector('[data-component-item="kbd-separator"]')).toHaveTextContent(
      "+"
    )
    expect(kbd).toHaveTextContent("P")
  })

  it("renders named keys and replaces children", () => {
    const { container } = render(<Kbd enter />)
    const kbd = container.querySelector("kbd")!
    expect(kbd.querySelector('[aria-label="Return"]')).toBeInTheDocument()
    expect(kbd).toHaveTextContent("⏎")
  })

  it("renders esc as the word Esc", () => {
    render(<Kbd esc />)
    expect(screen.getByText("Esc")).toBeInTheDocument()
  })

  it("parses inline glyph strings into icons", () => {
    const { container } = render(<Kbd>⌘K</Kbd>)
    const kbd = container.querySelector("kbd")!
    expect(kbd.querySelector('[aria-label="Command"]')).toBeInTheDocument()
    expect(kbd).toHaveTextContent("K")
  })

  it("exposes the surface data attribute", () => {
    const { container } = render(
      <Kbd surface={2}>
        K
      </Kbd>
    )
    expect(container.querySelector("kbd")).toHaveAttribute("data-surface", "2")
  })

  it("renders the platform script", () => {
    const { container } = render(<KbdPlatformScript />)
    expect(container.querySelector("script")).toBeInTheDocument()
  })
})
