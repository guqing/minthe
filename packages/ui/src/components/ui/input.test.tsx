import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Input,
  InputAction,
  InputAddon,
  InputControl,
  InputDescription,
  InputError,
  InputGroup,
  InputHeader,
  InputLabel,
  InputOptional,
  InputRoot,
  InputSuffix,
} from "./input"

function Demo(props: {
  disabled?: boolean
  onAction?: () => void
  surface?: 1 | 2
}) {
  return (
    <InputRoot validationMode="onBlur" disabled={props.disabled}>
      <InputHeader>
        <InputLabel>Email</InputLabel>
        <InputOptional>Optional</InputOptional>
      </InputHeader>
      <InputGroup surface={props.surface}>
        <InputAddon side="start">@</InputAddon>
        <InputControl
          type="email"
          name="email"
          placeholder="you@example.com"
          required
        />
        <InputSuffix>domain</InputSuffix>
        <InputAction aria-label="Copy" onClick={props.onAction}>
          C
        </InputAction>
      </InputGroup>
      <InputDescription>We never share your email.</InputDescription>
      <InputError match="valueMissing">Email is required</InputError>
    </InputRoot>
  )
}

describe("Input compound", () => {
  it("associates the label with the control and accepts typing", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const input = screen.getByLabelText("Email")
    expect(input).toHaveAttribute("placeholder", "you@example.com")
    expect(screen.getByText("Optional")).toBeInTheDocument()
    expect(screen.getByText("We never share your email.")).toBeInTheDocument()

    await user.type(input, "ada@example.com")
    expect(input).toHaveValue("ada@example.com")
    expect(input).not.toHaveAttribute("aria-invalid", "true")
  })

  it("shows the error on blur after the field is dirtied", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const input = screen.getByLabelText("Email")
    await user.type(input, "a")
    await user.clear(input)
    await user.tab()

    await waitFor(() =>
      expect(screen.getByText("Email is required")).toBeInTheDocument()
    )
    expect(input).toHaveAttribute("aria-invalid", "true")
    expect(input.closest("[data-slot=input-root]")).toHaveAttribute(
      "data-invalid"
    )
  })

  it("runs the action without focusing the control", async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()
    render(<Demo onAction={onAction} />)

    const input = screen.getByLabelText("Email")
    input.blur()
    await user.click(screen.getByRole("button", { name: "Copy" }))

    expect(onAction).toHaveBeenCalledTimes(1)
    expect(input).not.toHaveFocus()
  })

  it("disables the control through the field", () => {
    render(<Demo disabled />)

    expect(screen.getByLabelText("Email")).toBeDisabled()
    expect(screen.getByRole("button", { name: "Copy" })).toBeDisabled()
  })

  it("applies surface and size data attributes", () => {
    render(<Demo surface={2} />)

    expect(screen.getByLabelText("Email").closest("[data-slot=input-group]"))
      .toHaveAttribute("data-surface", "2")
  })

  it("keeps the standalone Input export", () => {
    render(<Input aria-label="Standalone" aria-invalid />)

    expect(screen.getByLabelText("Standalone")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  })
})
