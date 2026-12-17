import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerHexInput,
  ColorPickerInput,
  ColorPickerPresets,
  ColorPickerTrigger,
  normalizeHexColor,
  type ColorPickerProps,
} from "./color-picker"

function Demo(props: Partial<ColorPickerProps> = {}) {
  return (
    <ColorPicker defaultValue="#336699" {...props}>
      <ColorPickerTrigger />
      <ColorPickerContent>
        <ColorPickerInput />
        <ColorPickerHexInput />
        <ColorPickerPresets colors={["#336699", "#ff0000", "#00ff00"]} />
      </ColorPickerContent>
    </ColorPicker>
  )
}

describe("ColorPicker", () => {
  it("normalizes hex values", () => {
    expect(normalizeHexColor("#ABC")).toBe("#aabbcc")
    expect(normalizeHexColor(" 336699 ")).toBe("#336699")
    expect(normalizeHexColor("#GGGGGG")).toBeNull()
    expect(normalizeHexColor("")).toBeNull()
  })

  it("opens from the trigger, exposes controls and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("button", { name: /#336699/ })
    expect(trigger).toHaveAttribute("data-slot", "popover-trigger")
    expect(trigger).toHaveAttribute("data-component", "color-picker-trigger")
    expect(screen.queryByLabelText("Hex color")).not.toBeInTheDocument()

    await user.click(trigger)
    const native = await screen.findByLabelText("Pick color")
    expect(native).toHaveAttribute("type", "color")
    expect(native).toHaveValue("#336699")
    expect(screen.getByLabelText("Hex color")).toHaveValue("#336699")

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByLabelText("Hex color")).not.toBeInTheDocument()
    )
  })

  it("normalizes typed hex values and commits on blur", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: /#336699/ }))
    const hex = await screen.findByLabelText("Hex color")

    await user.clear(hex)
    await user.type(hex, "abc")
    await waitFor(() =>
      expect(onValueChange).toHaveBeenLastCalledWith("#aabbcc")
    )

    await user.tab()
    expect(hex).toHaveValue("#aabbcc")
    expect(screen.getByRole("button", { name: /#aabbcc/ })).toBeInTheDocument()
  })

  it("marks invalid hex input and does not emit invalid values", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: /#336699/ }))
    const hex = await screen.findByLabelText("Hex color")

    await user.clear(hex)
    await user.type(hex, "zzz")
    await user.tab()

    expect(hex).toHaveAttribute("aria-invalid", "true")
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("updates from the native color input", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: /#336699/ }))
    const native = await screen.findByLabelText("Pick color")

    const { fireEvent } = await import("@testing-library/react")
    fireEvent.change(native, { target: { value: "#123456" } })

    await waitFor(() =>
      expect(onValueChange).toHaveBeenLastCalledWith("#123456")
    )
    await waitFor(() =>
      expect(screen.getByLabelText("Hex color")).toHaveValue("#123456")
    )
  })

  it("supports presets with roving tabindex and arrow keys", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: /#336699/ }))
    const selectedPreset = await screen.findByRole("button", {
      name: "Use color #336699",
    })
    const red = screen.getByRole("button", { name: "Use color #ff0000" })
    const green = screen.getByRole("button", { name: "Use color #00ff00" })

    expect(selectedPreset).toHaveAttribute("aria-pressed", "true")
    expect(selectedPreset).toHaveAttribute("tabindex", "0")
    expect(red).toHaveAttribute("tabindex", "-1")
    expect(green).toHaveAttribute("tabindex", "-1")

    selectedPreset.focus()
    await user.keyboard("{ArrowRight}")
    expect(red).toHaveFocus()
    expect(red).toHaveAttribute("tabindex", "0")
    expect(selectedPreset).toHaveAttribute("tabindex", "-1")

    await user.keyboard("{Enter}")
    await waitFor(() => expect(onValueChange).toHaveBeenLastCalledWith("#ff0000"))
    expect(
      document.querySelector('[data-component="color-picker-trigger"]')
    ).toHaveTextContent("#ff0000")
  })

  it("supports controlled value and disabled state", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { rerender } = render(
      <Demo value="#112233" onValueChange={onValueChange} />
    )

    const trigger = document.querySelector(
      '[data-component="color-picker-trigger"]'
    ) as HTMLElement
    expect(trigger).toHaveTextContent("#112233")
    await user.click(trigger)
    await user.click(
      await screen.findByRole("button", { name: "Use color #ff0000" })
    )
    expect(onValueChange).toHaveBeenLastCalledWith("#ff0000")
    expect(trigger).toHaveTextContent("#112233")

    rerender(<Demo value="#445566" disabled onValueChange={onValueChange} />)
    const disabledTrigger = screen.getByRole("button", { name: /#445566/ })
    expect(disabledTrigger).toBeDisabled()
  })
})
