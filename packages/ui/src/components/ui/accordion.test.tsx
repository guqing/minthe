import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "./accordion"

function Demo({
  multiple,
  onValueChange,
}: {
  multiple?: boolean
  onValueChange?: (value: string[]) => void
}) {
  return (
    <Accordion multiple={multiple} onValueChange={onValueChange} variant="filled">
      <AccordionItem value="one">
        <AccordionHeader>
          <AccordionTrigger>First section</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>First content</AccordionContent>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionHeader>
          <AccordionTrigger>Second section</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>Second content</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

describe("Accordion", () => {
  it("opens and closes an item on click", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("button", { name: "First section" })
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(screen.queryByText("First content")).not.toBeInTheDocument()

    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("First content")).toBeInTheDocument()
    expect(screen.getByRole("region")).toHaveTextContent("First content")

    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    await waitFor(() =>
      expect(screen.queryByText("First content")).not.toBeInTheDocument()
    )
  })

  it("toggles with Enter and Space on the keyboard", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("button", { name: "First section" })
    trigger.focus()

    await user.keyboard("{Enter}")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("First content")).toBeInTheDocument()

    await user.keyboard(" ")
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    await waitFor(() =>
      expect(screen.queryByText("First content")).not.toBeInTheDocument()
    )
  })

  it("keeps a single item open by default and reports value changes", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: "First section" }))
    expect(screen.getByText("First content")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Second section" }))
    expect(await screen.findByText("Second content")).toBeInTheDocument()
    expect(screen.queryByText("First content")).not.toBeInTheDocument()
    expect(onValueChange).toHaveBeenLastCalledWith(["two"], expect.anything())
  })

  it("allows multiple open items when multiple is set", async () => {
    const user = userEvent.setup()
    render(<Demo multiple />)

    await user.click(screen.getByRole("button", { name: "First section" }))
    await user.click(screen.getByRole("button", { name: "Second section" }))

    expect(screen.getByText("First content")).toBeInTheDocument()
    expect(screen.getByText("Second content")).toBeInTheDocument()
  })

  it("exposes data slots for every part", async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo />)

    expect(container.querySelector('[data-slot="accordion"]')).toBeInTheDocument()
    expect(container.querySelector('[data-slot="accordion-item"]')).toBeInTheDocument()
    expect(container.querySelector('[data-slot="accordion-header"]')).toBeInTheDocument()
    expect(container.querySelector('[data-slot="accordion-trigger"]')).toBeInTheDocument()

    const trigger = screen.getByRole("button", { name: "First section" })
    await user.click(trigger)
    expect(
      container.querySelector('[data-slot="accordion-content"]')
    ).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="accordion-content-inner"]')
    ).toBeInTheDocument()
  })
})
