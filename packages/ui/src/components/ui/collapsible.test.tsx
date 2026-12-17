import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "./button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./collapsible"

function Demo({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  return (
    <Collapsible onOpenChange={onOpenChange}>
      <CollapsibleTrigger
        render={<Button variant="ghost" size="small" />}
      >
        Toggle details
      </CollapsibleTrigger>
      <CollapsibleContent>Collapsible body</CollapsibleContent>
    </Collapsible>
  )
}

describe("Collapsible", () => {
  it("opens and closes on click", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("button", { name: "Toggle details" })
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(screen.queryByText("Collapsible body")).not.toBeInTheDocument()

    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("Collapsible body")).toBeInTheDocument()

    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    await waitFor(() =>
      expect(screen.queryByText("Collapsible body")).not.toBeInTheDocument()
    )
  })

  it("toggles with the keyboard and preserves event details", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<Demo onOpenChange={onOpenChange} />)

    const trigger = screen.getByRole("button", { name: "Toggle details" })
    expect(trigger.tagName).toBe("BUTTON")
    trigger.focus()

    await user.keyboard("{Enter}")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything())

    await user.keyboard(" ")
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(onOpenChange).toHaveBeenLastCalledWith(false, expect.anything())
  })

  it("starts open with defaultOpen and renders slots", () => {
    render(
      <Collapsible defaultOpen>
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsibleContent>Visible body</CollapsibleContent>
      </Collapsible>
    )

    expect(screen.getByRole("button", { name: "Details" })).toHaveAttribute(
      "aria-expanded",
      "true"
    )
    expect(screen.getByText("Visible body")).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="collapsible"]')
    ).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="collapsible-trigger"]')
    ).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="collapsible-content"]')
    ).toBeInTheDocument()
  })
})
