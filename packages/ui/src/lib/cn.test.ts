import { describe, expect, it } from "vitest"
import { cn } from "./cn"

describe("cn", () => {
  it("keeps the last font-size token", () => {
    expect(cn("text-title", "text-heading")).toBe("text-heading")
  })

  it("does not merge a font size with a text color", () => {
    expect(cn("text-title", "text-foreground")).toBe(
      "text-title text-foreground"
    )
  })

  it("merges surface background tokens", () => {
    expect(cn("bg-background", "bg-surface-raised")).toBe("bg-surface-raised")
  })

  it("merges shadow tokens", () => {
    expect(cn("shadow-weak", "shadow-strong")).toBe("shadow-strong")
  })

  it("keeps border colors separate from border widths", () => {
    expect(cn("border", "border-border")).toBe("border border-border")
  })
})
