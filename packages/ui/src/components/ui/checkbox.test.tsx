import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Checkbox,
  CheckboxContent,
  CheckboxDescription,
  CheckboxField,
  CheckboxHeader,
  CheckboxHint,
  CheckboxLabel,
} from "./checkbox"

function Demo(props: {
  variant?: "default" | "card"
  side?: "start" | "end"
  size?: "small" | "base"
  disabled?: boolean
  indeterminate?: boolean
  onCheckedChange?: (checked: boolean) => void
}) {
  return (
    <CheckboxField
      variant={props.variant}
      side={props.side}
      size={props.size}
      disabled={props.disabled}
    >
      <Checkbox
        name="terms"
        indeterminate={props.indeterminate}
        onCheckedChange={props.onCheckedChange}
      />
      <CheckboxContent>
        <CheckboxHeader>
          <CheckboxLabel>Accept terms</CheckboxLabel>
          <CheckboxHint>Required</CheckboxHint>
        </CheckboxHeader>
        <CheckboxDescription>
          You agree to the terms of service.
        </CheckboxDescription>
      </CheckboxContent>
    </CheckboxField>
  )
}

describe("Checkbox", () => {
  it("toggles when clicked", async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Demo onCheckedChange={onCheckedChange} />)

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" })
    expect(checkbox).toHaveAttribute("aria-checked", "false")

    await user.click(checkbox)
    expect(checkbox).toHaveAttribute("aria-checked", "true")
    expect(onCheckedChange).toHaveBeenCalled()
    expect(onCheckedChange.mock.calls[0][0]).toBe(true)

    await user.click(checkbox)
    expect(checkbox).toHaveAttribute("aria-checked", "false")
  })

  it("toggles when the label is clicked", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByText("Accept terms"))

    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "true")
  })

  it("toggles with the keyboard", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const checkbox = screen.getByRole("checkbox")
    checkbox.focus()
    await user.keyboard(" ")

    expect(checkbox).toHaveAttribute("aria-checked", "true")
  })

  it("exposes the indeterminate state", () => {
    render(<Demo indeterminate />)

    const checkbox = screen.getByRole("checkbox")
    expect(checkbox).toHaveAttribute("data-indeterminate")
    expect(checkbox).toHaveAttribute("aria-checked", "mixed")
  })

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup()
    render(<Demo disabled />)

    const checkbox = screen.getByRole("checkbox")
    await user.click(checkbox)

    expect(checkbox).toHaveAttribute("aria-checked", "false")
    expect(checkbox).toBeDisabled()
  })

  it("applies the card variant and control side", () => {
    render(<Demo variant="card" side="end" size="base" />)

    const field = screen.getByRole("group", { hidden: true })
    expect(field).toHaveAttribute("data-variant", "card")
    expect(field).toHaveAttribute("data-control-side", "end")
    expect(field).toHaveAttribute("data-text-size", "base")
    expect(screen.getByText("You agree to the terms of service."))
      .toHaveAttribute("data-slot", "checkbox-description")
  })
})
