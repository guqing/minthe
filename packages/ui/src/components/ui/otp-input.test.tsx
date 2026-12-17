import * as React from "react"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  OTPInput,
  OTPInputDescription,
  OTPInputError,
  OTPInputGroup,
  OTPInputHeader,
  OTPInputLabel,
  OTPInputOptional,
  OTPInputSeparator,
  OTPInputSlot,
} from "./otp-input"

type DemoProps = Partial<React.ComponentProps<typeof OTPInput>>

function Demo(props: DemoProps) {
  return (
    <OTPInput length={6} name="code" {...props}>
      <OTPInputHeader>
        <OTPInputLabel>Verification code</OTPInputLabel>
        <OTPInputOptional>(Optional)</OTPInputOptional>
      </OTPInputHeader>
      <OTPInputGroup size="base">
        {Array.from({ length: 6 }, (_, index) => (
          <OTPInputSlot key={index} />
        ))}
      </OTPInputGroup>
      <OTPInputDescription>Enter the code we emailed you.</OTPInputDescription>
      <OTPInputError>That code is incorrect.</OTPInputError>
    </OTPInput>
  )
}

describe("OTPInput", () => {
  it("renders one fieldset, one slot per character and an ordered group", () => {
    const { container } = render(<Demo />)

    const root = container.querySelector('[data-component-item="otp-input"]')
    expect(root?.tagName).toBe("FIELDSET")
    expect(screen.getAllByRole("textbox")).toHaveLength(6)
    expect(screen.getByText("Verification code")).toHaveAttribute(
      "data-component-item",
      "otp-input-label"
    )
    expect(container.querySelector('[data-component-item="otp-input-group"]'))
      .toHaveAttribute("data-size", "base")
    expect(
      container.querySelector('[data-component-item="otp-input-description"]')
    ).toHaveTextContent("Enter the code we emailed you.")
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })

  it("advances while typing and reports the complete value", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const onValueComplete = vi.fn()
    render(
      <Demo onValueChange={onValueChange} onValueComplete={onValueComplete} />
    )

    await user.click(screen.getAllByRole("textbox")[0])
    await user.keyboard("123456")

    await waitFor(() => expect(onValueComplete).toHaveBeenCalledWith(
      "123456",
      expect.objectContaining({ reason: "input-change" })
    ))
    expect(onValueChange).toHaveBeenLastCalledWith(
      "123456",
      expect.objectContaining({ reason: "input-change" })
    )
    expect(
      screen
        .getAllByRole("textbox")
        .map((input) => (input as HTMLInputElement).value)
    ).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
    ])
  })

  it("supports custom separators, masking and accessible slot labels", () => {
    const { container } = render(
      <OTPInput length={4} mask>
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSeparator />
        <OTPInputSlot />
        <OTPInputSlot />
      </OTPInput>
    )

    expect(
      container.querySelector('[data-component-item="otp-input-separator"]')
    ).toHaveAttribute("aria-hidden", "true")
    const slots = Array.from(
      container.querySelectorAll<HTMLInputElement>(
        '[data-component-item="otp-input-slot"]'
      )
    )
    expect(slots[0]).toHaveAttribute("type", "password")
    const labels = slots.map((input) => input.getAttribute("aria-label"))
    expect(labels).toEqual([
      null,
      "Character 2 of 4",
      "Character 3 of 4",
      "Character 4 of 4",
    ])
    expect(container.querySelector('[data-component-item="otp-input"]'))
      .toBeInTheDocument()
  })

  it("shows its error and disables every slot", async () => {
    const user = userEvent.setup()
    const { rerender } = render(<Demo />)
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()

    rerender(<Demo invalid />)
    expect(screen.getByRole("alert")).toHaveTextContent(
      "That code is incorrect."
    )

    rerender(<Demo disabled />)
    const inputs = screen.getAllByRole("textbox")
    expect(inputs.every((input) => input.hasAttribute("disabled"))).toBe(true)
    await user.click(inputs[0])
    expect(inputs[0]).not.toHaveFocus()
  })

  it("supports a controlled value and typed input filtering", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { rerender } = render(
      <Demo value="12" onValueChange={onValueChange} />
    )
    const inputs = screen.getAllByRole("textbox")
    expect(inputs[0]).toHaveValue("1")
    expect(inputs[2]).toHaveValue("")

    await user.click(inputs[2])
    await user.keyboard("x")
    expect(onValueChange).not.toHaveBeenCalledWith(
      "12x",
      expect.anything()
    )

    rerender(<Demo value="123" onValueChange={onValueChange} />)
    expect(screen.getAllByRole("textbox")[2]).toHaveValue("3")
  })
})
