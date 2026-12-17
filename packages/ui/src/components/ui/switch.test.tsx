import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Switch,
  SwitchContent,
  SwitchDescription,
  SwitchField,
  SwitchHeader,
  SwitchHint,
  SwitchLabel,
} from "./switch"

function Demo(props: {
  side?: "start" | "end"
  size?: "base" | "small"
  disabled?: boolean
  onCheckedChange?: (checked: boolean) => void
}) {
  return (
    <SwitchField
      side={props.side}
      size={props.size}
      disabled={props.disabled}
    >
      <Switch
        name="notifications"
        onCheckedChange={props.onCheckedChange}
      />
      <SwitchContent>
        <SwitchHeader>
          <SwitchLabel>Notifications</SwitchLabel>
          <SwitchHint>Recommended</SwitchHint>
        </SwitchHeader>
        <SwitchDescription>Receive product updates by email.</SwitchDescription>
      </SwitchContent>
    </SwitchField>
  )
}

describe("Switch", () => {
  it("toggles when clicked", async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Demo onCheckedChange={onCheckedChange} />)

    const sw = screen.getByRole("switch", { name: "Notifications" })
    expect(sw).toHaveAttribute("aria-checked", "false")

    await user.click(sw)
    expect(sw).toHaveAttribute("aria-checked", "true")
    expect(onCheckedChange).toHaveBeenCalled()
    expect(onCheckedChange.mock.calls[0][0]).toBe(true)

    await user.click(sw)
    expect(sw).toHaveAttribute("aria-checked", "false")
  })

  it("toggles when the label is clicked", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByText("Notifications"))

    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true")
  })

  it("toggles with the keyboard", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const sw = screen.getByRole("switch")
    sw.focus()
    await user.keyboard(" ")

    expect(sw).toHaveAttribute("aria-checked", "true")
  })

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup()
    render(<Demo disabled />)

    const sw = screen.getByRole("switch")
    await user.click(sw)

    expect(sw).toHaveAttribute("aria-checked", "false")
    expect(sw).toHaveAttribute("aria-disabled", "true")
  })

  it("applies size and control side data attributes", () => {
    render(<Demo side="end" size="base" />)

    const field = screen.getByRole("group")
    expect(field).toHaveAttribute("data-control-side", "end")
    expect(field).toHaveAttribute("data-text-size", "base")
    expect(screen.getByText("Receive product updates by email.")).toHaveAttribute(
      "data-slot",
      "switch-description"
    )
  })
})
