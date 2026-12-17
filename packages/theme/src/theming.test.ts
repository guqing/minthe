import { describe, expect, it } from "vitest"
import { wcagContrast } from "culori"
import { createTheme, themeToCss } from "./theming"

describe("theming", () => {
  it("returns light and dark token maps", () => {
    const theme = createTheme()
    expect(theme.light["--brand"]).toBe("#16433c")
    expect(theme.dark["--brand"]).toBe("#004744")
    expect(theme.light["--ring"]).toBeTruthy()
    expect(theme.dark["--selection"]).toContain("color-mix")
  })

  it("uses the dark brand override", () => {
    const theme = createTheme({ brand: { light: "#3E63DD", dark: "#5B7CFA" } })
    expect(theme.light["--brand"]).toBe("#3e63dd")
    expect(theme.dark["--brand"]).toBe("#5b7cfa")
  })

  it("picks a readable brand foreground", () => {
    const theme = createTheme({ brand: { light: "#FFFFFF", dark: "#000000" } })
    expect(wcagContrast(theme.light["--brand-foreground"], theme.light["--brand"])).toBeGreaterThanOrEqual(4.5)
    expect(wcagContrast(theme.dark["--brand-foreground"], theme.dark["--brand"])).toBeGreaterThanOrEqual(4.5)
  })

  it("keeps the focus ring at 3:1 on surfaces", () => {
    const theme = createTheme({ brand: { light: "#F9F9F9", dark: "#F9F9F9" } })
    expect(wcagContrast(theme.light["--ring"], "#F9F9F9")).toBeGreaterThanOrEqual(3)
    expect(wcagContrast(theme.dark["--ring"], "#191919")).toBeGreaterThanOrEqual(3)
  })

  it("throws on unsupported colors", () => {
    expect(() => createTheme({ brand: { light: "not-a-color" } })).toThrow()
  })

  it("serializes to CSS", () => {
    const css = themeToCss(createTheme())
    expect(css).toContain(":root[data-minthe-theme]")
    expect(css).toContain(".dark[data-minthe-theme]")
    expect(css).toContain("--brand:")
  })
})
