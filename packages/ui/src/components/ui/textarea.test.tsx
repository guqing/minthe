import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import {
  TextareaControl,
  TextareaDescription,
  TextareaError,
  TextareaGroup,
  TextareaHeader,
  TextareaLabel,
  TextareaOptional,
  TextareaRoot,
} from "./textarea"

function Demo(props: {
  disabled?: boolean
  autosize?: boolean
  maxRows?: number
}) {
  return (
    <TextareaRoot validationMode="onBlur" disabled={props.disabled}>
      <TextareaHeader>
        <TextareaLabel>Message</TextareaLabel>
        <TextareaOptional>Optional</TextareaOptional>
      </TextareaHeader>
      <TextareaGroup surface={2}>
        <TextareaControl
          name="message"
          placeholder="Write a message"
          required
          autosize={props.autosize}
          maxRows={props.maxRows}
        />
      </TextareaGroup>
      <TextareaDescription>Markdown is supported.</TextareaDescription>
      <TextareaError match="valueMissing">Message is required</TextareaError>
    </TextareaRoot>
  )
}

describe("Textarea compound", () => {
  it("associates the label and renders the supporting text", () => {
    render(<Demo />)

    const textarea = screen.getByLabelText("Message")
    expect(textarea.tagName).toBe("TEXTAREA")
    expect(screen.getByText("Optional")).toBeInTheDocument()
    expect(screen.getByText("Markdown is supported.")).toBeInTheDocument()
    expect(textarea.closest("[data-slot=textarea-group]")).toHaveAttribute(
      "data-surface",
      "2"
    )
  })

  it("validates on blur after the field is dirtied", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const textarea = screen.getByLabelText("Message")
    await user.type(textarea, "a")
    await user.clear(textarea)
    await user.tab()

    await waitFor(() =>
      expect(screen.getByText("Message is required")).toBeInTheDocument()
    )
    expect(textarea).toHaveAttribute("aria-invalid", "true")
  })

  it("uses three rows by default and caps autosize height", () => {
    render(<Demo autosize maxRows={6} />)

    const textarea = screen.getByLabelText("Message")
    expect(textarea).toHaveAttribute("rows", "3")
    expect(textarea).toHaveClass("field-sizing-content")
    expect(textarea.style.minHeight).toBe(
      "calc(3lh + 2 * var(--textarea-padding-block, 0px))"
    )
    expect(textarea.style.maxHeight).toBe(
      "calc(6lh + 2 * var(--textarea-padding-block, 0px))"
    )
  })

  it("disables the control through the field", () => {
    render(<Demo disabled />)

    expect(screen.getByLabelText("Message")).toBeDisabled()
  })
})
