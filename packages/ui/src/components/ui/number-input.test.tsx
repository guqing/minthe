import * as React from "react"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  NumberInput,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputInput,
} from "./number-input"

type DemoProps = Partial<React.ComponentProps<typeof NumberInput>>

function Demo(props: DemoProps) {
  return (
    <NumberInput defaultValue={5} {...props}>
      <NumberInputGroup>
        <NumberInputDecrement />
        <NumberInputInput aria-label="Quantity" />
        <NumberInputIncrement />
      </NumberInputGroup>
    </NumberInput>
  )
}

describe("NumberInput", () => {
  it("renders the Base UI parts with slots and increment/decrement", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const input = screen.getByRole("textbox", { name: "Quantity" })
    expect(input).toHaveValue("5")
    expect(document.querySelector('[data-slot="number-input"]')).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="number-input-group"]')
    ).toBeInTheDocument()
    expect(input).toHaveAttribute("data-slot", "number-input-input")

    await user.click(screen.getByRole("button", { name: "Increase" }))
    await waitFor(() => expect(input).toHaveValue("6"))

    await user.click(screen.getByRole("button", { name: "Decrease" }))
    await waitFor(() => expect(input).toHaveValue("5"))
  })

  it("allows typing a value", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    const input = screen.getByRole("textbox", { name: "Quantity" })
    await user.clear(input)
    await user.type(input, "42")

    await waitFor(() => expect(input).toHaveValue("42"))
    expect(onValueChange).toHaveBeenLastCalledWith(
      42,
      expect.objectContaining({ reason: "input-change" })
    )
  })

  it("supports keyboard stepping and respects min/max", async () => {
    const user = userEvent.setup()
    render(<Demo defaultValue={0} min={0} max={2} />)

    const input = screen.getByRole("textbox", { name: "Quantity" })
    input.focus()

    await user.keyboard("{ArrowDown}")
    await waitFor(() => expect(input).toHaveValue("0"))

    await user.keyboard("{ArrowUp}")
    await waitFor(() => expect(input).toHaveValue("1"))

    await user.keyboard("{ArrowUp}{ArrowUp}")
    await waitFor(() => expect(input).toHaveValue("2"))
  })

  it("supports controlled value and exposes change event details", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo value={10} onValueChange={onValueChange} />)

    const input = screen.getByRole("textbox", { name: "Quantity" })
    expect(input).toHaveValue("10")

    await user.click(screen.getByRole("button", { name: "Increase" }))
    await waitFor(() => expect(onValueChange).toHaveBeenCalled())
    expect(onValueChange).toHaveBeenLastCalledWith(
      11,
      expect.objectContaining({ reason: "increment-press" })
    )
    expect(input).toHaveValue("10")
  })

  it("applies error styling and syncs invalid state to group and input", () => {
    render(<Demo invalid />)

    const group = document.querySelector(
      '[data-slot="number-input-group"]'
    ) as HTMLElement
    const input = screen.getByRole("textbox", { name: "Quantity" })

    expect(group).toHaveAttribute("data-invalid", "")
    expect(group).toHaveAttribute("aria-invalid", "true")
    expect(group.className).toContain("data-invalid:border-destructive")
    expect(input).toHaveAttribute("aria-invalid", "true")
  })

  it("disables inputs and buttons when disabled", async () => {
    const user = userEvent.setup()
    render(<Demo disabled />)

    const input = screen.getByRole("textbox", { name: "Quantity" })
    expect(input).toBeDisabled()
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Decrease" })).toBeDisabled()

    await user.click(screen.getByRole("button", { name: "Increase" }))
    expect(input).toHaveValue("5")
  })
})
