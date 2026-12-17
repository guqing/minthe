import * as React from "react"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  OTPInput,
  OTPInputSeparator,
  OTPInputSlot,
} from "./otp-input"

type OTPInputProps = React.ComponentProps<typeof OTPInput>

function getInputByLabel(label: string) {
  const input = screen
    .getAllByLabelText(label)
    .find((element) => element.tagName === "INPUT")
  if (!input) {
    throw new Error(`No input found for label: ${label}`)
  }
  return input
}

function Demo(props: Partial<OTPInputProps>) {
  return (
    <div>
      <label htmlFor="verification-code">Verification code</label>
      <OTPInput id="verification-code" length={6} {...props} />
    </div>
  )
}

describe("OTPInput", () => {
  it("renders one slot per character and advances while typing", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    const first = getInputByLabel("Verification code") as HTMLInputElement
    expect(first).toHaveAttribute("data-slot", "otp-input-slot")
    expect(screen.getAllByRole("textbox")).toHaveLength(6)
    expect(screen.getByLabelText("Character 2 of 6")).toBeInTheDocument()

    await user.click(first)
    await user.keyboard("123")

    await waitFor(() =>
      expect(screen.getByLabelText("Character 3 of 6")).toHaveValue("3")
    )
    expect(first).toHaveValue("1")
    expect(screen.getByLabelText("Character 2 of 6")).toHaveValue("2")
    expect(onValueChange).toHaveBeenLastCalledWith(
      "123",
      expect.objectContaining({ reason: "input-change" })
    )

    await user.keyboard("{ArrowLeft}")
    await waitFor(() =>
      expect(screen.getByLabelText("Character 3 of 6")).toHaveFocus()
    )
    await user.keyboard("{Home}")
    await waitFor(() =>
      expect(getInputByLabel("Verification code")).toHaveFocus()
    )
  })

  it("fires onValueComplete when all slots are filled", async () => {
    const user = userEvent.setup()
    const onValueComplete = vi.fn()
    render(<Demo onValueComplete={onValueComplete} />)

    await user.click(getInputByLabel("Verification code"))
    await user.keyboard("123456")

    await waitFor(() =>
      expect(onValueComplete).toHaveBeenCalledWith(
        "123456",
        expect.objectContaining({ reason: "input-change" })
      )
    )
  })

  it("supports controlled value", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { rerender } = render(
      <div>
        <label htmlFor="controlled-code">Code</label>
        <OTPInput
          id="controlled-code"
          length={4}
          value="12"
          onValueChange={onValueChange}
        />
      </div>
    )

    const third = screen.getByLabelText("Character 3 of 4")
    expect(getInputByLabel("Code")).toHaveValue("1")
    expect(third).toHaveValue("")

    await user.click(third)
    await user.keyboard("3")

    await waitFor(() =>
      expect(onValueChange).toHaveBeenLastCalledWith(
        "123",
        expect.objectContaining({ reason: "input-change" })
      )
    )
    expect(third).toHaveValue("")

    rerender(
      <div>
        <label htmlFor="controlled-code">Code</label>
        <OTPInput
          id="controlled-code"
          length={4}
          value="123"
          onValueChange={onValueChange}
        />
      </div>
    )
    expect(screen.getByLabelText("Character 3 of 4")).toHaveValue("3")
  })

  it("renders custom slots, separators and masks input", () => {
    render(
      <div>
        <label htmlFor="custom-code">Custom code</label>
        <OTPInput id="custom-code" length={3} mask>
          <OTPInputSlot />
          <OTPInputSeparator />
          <OTPInputSlot aria-label="Character 2 of 3" />
          <OTPInputSlot aria-label="Character 3 of 3" />
        </OTPInput>
      </div>
    )

    expect(screen.getByRole("separator")).toHaveAttribute(
      "data-slot",
      "otp-input-separator"
    )
    expect(getInputByLabel("Custom code")).toHaveAttribute(
      "type",
      "password"
    )
  })

  it("exposes group role and disabled state", async () => {
    const user = userEvent.setup()
    const onValueInvalid = vi.fn()
    render(
      <Demo
        disabled
        validationType="numeric"
        onValueInvalid={onValueInvalid}
      />
    )

    expect(
      screen.getByRole("group", { name: "Verification code" })
    ).toBeInTheDocument()
    expect(getInputByLabel("Verification code")).toBeDisabled()
    expect(screen.getByLabelText("Character 2 of 6")).toBeDisabled()

    await user.click(getInputByLabel("Verification code"))
    expect(onValueInvalid).not.toHaveBeenCalled()
  })
})
