import * as React from "react"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputDescription,
  NumberInputError,
  NumberInputGroup,
  NumberInputHeader,
  NumberInputIncrement,
  NumberInputLabel,
  NumberInputOptional,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from "./number-input"

type DemoProps = Partial<React.ComponentProps<typeof NumberInput>>

function Demo(props: DemoProps) {
  return (
    <NumberInput defaultValue={5} name="quantity" {...props}>
      <NumberInputHeader>
        <NumberInputLabel>Quantity</NumberInputLabel>
        <NumberInputOptional>(Optional)</NumberInputOptional>
      </NumberInputHeader>
      <NumberInputGroup size="base">
        <NumberInputDecrement />
        <NumberInputControl aria-label="Quantity" />
        <NumberInputIncrement />
      </NumberInputGroup>
      <NumberInputDescription>Between 1 and 50 seats.</NumberInputDescription>
      <NumberInputError>Enter a quantity to continue.</NumberInputError>
    </NumberInput>
  )
}

describe("NumberInput", () => {
  it("renders the fieldset, label, group, control and steppers", () => {
    const { container } = render(<Demo />)

    const root = container.querySelector(
      '[data-component-item="number-input"]'
    )
    expect(root?.tagName).toBe("FIELDSET")
    expect(root).toHaveAttribute("data-input-field", "")
    expect(container.querySelector('input[name="quantity"]')).toHaveValue(5)
    expect(screen.getByText("Quantity")).toHaveAttribute(
      "data-component-item",
      "number-input-label"
    )
    expect(screen.getByText("(Optional)")).toHaveClass("text-13-regular")
    expect(screen.getByRole("textbox", { name: "Quantity" })).toHaveValue("5")
    expect(screen.getByRole("button", { name: "Increase" })).toHaveAttribute(
      "data-number-stepper",
      ""
    )
    expect(screen.getByRole("button", { name: "Decrease" })).toBeInTheDocument()
    expect(container.querySelector('[data-component-item="number-input-group"]'))
      .toHaveAttribute("data-size", "base")
    expect(
      container.querySelector('[data-component-item="number-input-description"]')
    ).toHaveTextContent("Between 1 and 50 seats.")
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })

  it("steps through the steppers and supports typing", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    const input = screen.getByRole("textbox", { name: "Quantity" })
    await user.click(screen.getByRole("button", { name: "Increase" }))
    await waitFor(() => expect(input).toHaveValue("6"))
    expect(onValueChange).toHaveBeenLastCalledWith(
      6,
      expect.objectContaining({ reason: "increment-press" })
    )

    await user.clear(input)
    await user.type(input, "42")
    await waitFor(() => expect(input).toHaveValue("42"))
  })

  it("respects min and max while stepping", async () => {
    const user = userEvent.setup()
    render(<Demo defaultValue={0} max={1} min={0} />)
    const input = screen.getByRole("textbox", { name: "Quantity" })

    await user.click(screen.getByRole("button", { name: "Decrease" }))
    expect(input).toHaveValue("0")
    await user.click(screen.getByRole("button", { name: "Increase" }))
    await waitFor(() => expect(input).toHaveValue("1"))
    await user.click(screen.getByRole("button", { name: "Increase" }))
    expect(input).toHaveValue("1")
  })

  it("shows the error only when invalid and disables every part", async () => {
    const user = userEvent.setup()
    const { rerender } = render(<Demo />)
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()

    rerender(<Demo invalid />)
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a quantity to continue."
    )
    expect(screen.getByRole("textbox", { name: "Quantity" })).toHaveAttribute(
      "aria-invalid",
      "true"
    )

    rerender(<Demo disabled />)
    expect(screen.getByRole("textbox", { name: "Quantity" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled()
    await user.click(screen.getByRole("button", { name: "Increase" }))
    expect(screen.getByRole("textbox", { name: "Quantity" })).toHaveValue("5")
  })

  it("renders a scrub area with the cursor hook", () => {
    const { container } = render(
      <NumberInput defaultValue={10}>
        <NumberInputGroup size="small">
          <NumberInputControl aria-label="Seats" />
          <NumberInputScrubArea variant="addon">
            seats
            <NumberInputScrubAreaCursor />
          </NumberInputScrubArea>
        </NumberInputGroup>
      </NumberInput>
    )

    expect(
      container.querySelector('[data-component-item="number-input-scrub-area"]')
    ).toHaveAttribute("data-input-addon", "end")
    expect(screen.getByText("seats")).toHaveClass("cursor-scrub")
  })
})
