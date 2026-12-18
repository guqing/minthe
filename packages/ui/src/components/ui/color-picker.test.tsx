import * as React from "react"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  ColorPicker,
  ColorPickerControl,
  ColorPickerDescription,
  ColorPickerError,
  ColorPickerGroup,
  ColorPickerHeader,
  ColorPickerLabel,
  ColorPickerOptional,
  ColorPickerPortal,
  ColorPickerPositioner,
  ColorPickerPopup,
  ColorPickerSwatch,
  parseColor,
  toHex,
} from "./color-picker"

type DemoProps = Partial<React.ComponentProps<typeof ColorPicker>>

function Demo(props: DemoProps) {
  return (
    <ColorPicker defaultValue="#16A34A" name="brand" {...props}>
      <ColorPickerHeader>
        <ColorPickerLabel>Brand color</ColorPickerLabel>
        <ColorPickerOptional>(Optional)</ColorPickerOptional>
      </ColorPickerHeader>
      <ColorPickerGroup size="base">
        <ColorPickerSwatch />
        <ColorPickerControl aria-label="Hex color" />
      </ColorPickerGroup>
      <ColorPickerDescription>Hex, rgb(), hsl(), or a named color</ColorPickerDescription>
      <ColorPickerError>Enter a valid color.</ColorPickerError>
      <ColorPickerPortal>
        <ColorPickerPositioner>
          <ColorPickerPopup />
        </ColorPickerPositioner>
      </ColorPickerPortal>
    </ColorPicker>
  )
}

describe("ColorPicker", () => {
  it("parses and normalizes CSS colors", () => {
    expect(parseColor("#16A34A")).toEqual({ r: 22, g: 163, b: 74, a: 1 })
    expect(parseColor("rgb(22 163 74 / 50%)")).toEqual({
      r: 22,
      g: 163,
      b: 74,
      a: 0.5,
    })
    expect(parseColor("hsl(145 76% 36%)")).toMatchObject({
      r: 22,
      g: 162,
      b: 80,
      a: 1,
    })
    expect(parseColor("not-a-color")).toBeNull()
    expect(toHex({ r: 22, g: 163, b: 74, a: 1 })).toBe("#16A34A")
    expect(toHex({ r: 22, g: 163, b: 74, a: 0.5 })).toBe("#16A34A80")
  })

  it("renders a fieldset, hidden input, swatch and hex control", () => {
    const { container } = render(<Demo />)

    const root = container.querySelector(
      '[data-component-item="color-picker"]'
    )
    expect(root?.tagName).toBe("FIELDSET")
    expect(container.querySelector('input[name="brand"]')).toHaveValue(
      "16A34A"
    )
    expect(screen.getByRole("button", { name: "Open color picker" }))
      .toHaveAttribute("data-component-item", "color-picker-swatch")
    expect(screen.getByRole("textbox", { name: "Hex color" })).toHaveValue(
      "16A34A"
    )
    expect(container.querySelector('[data-component-item="color-picker-group"]'))
      .toHaveAttribute("data-size", "base")
    expect(
      container.querySelector('[data-component-item="color-picker-description"]')
    ).toHaveTextContent("Hex, rgb(), hsl(), or a named color")
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })

  it("opens the dialog from the swatch and closes it again", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByRole("button", { name: "Open color picker" }))
    const dialog = await screen.findByRole("dialog", { name: "Color picker" })
    expect(dialog).toHaveAttribute("data-component-item", "color-picker-popup")
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "Color picker" })
      ).not.toBeInTheDocument()
    )
  })

  it("commits typed hex values on blur", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(<Demo onValueChange={onValueChange} />)
    const input = screen.getByRole("textbox", { name: "Hex color" })

    await user.clear(input)
    await user.type(input, "FF0000")
    fireEvent.blur(input)

    await waitFor(() =>
      expect(onValueChange).toHaveBeenLastCalledWith(
        "#FF0000",
        expect.objectContaining({ reason: "input" })
      )
    )
    expect(container.querySelector('input[name="brand"]')).toHaveValue(
      "FF0000"
    )
    expect(input).toHaveValue("FF0000")
  })

  it("ignores invalid text and restores the current value", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    const input = screen.getByRole("textbox", { name: "Hex color" })

    await user.clear(input)
    await user.type(input, "zzz")
    fireEvent.blur(input)
    expect(input).toHaveValue("16A34A")
  })

  it("focuses the area on keyboard open and the popup on pointer open", async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo />)
    const trigger = screen.getByRole("button", { name: "Open color picker" })
    const areaName = "Saturation and brightness"

    trigger.focus()
    await user.keyboard("{Enter}")
    const area = await screen.findByRole("slider", { name: areaName })
    await waitFor(() => expect(area).toHaveFocus())

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("slider", { name: areaName })).not.toBeInTheDocument()
    )

    await user.click(trigger)
    await screen.findByRole("slider", { name: areaName })
    const popup = container.ownerDocument.querySelector(
      '[data-component-item="color-picker-popup"]'
    ) as HTMLElement
    await waitFor(() => expect(popup).toHaveFocus())
  })

  it("keeps the field disabled and shows its error", async () => {
    const user = userEvent.setup()
    const { rerender } = render(<Demo invalid />)
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a valid color."
    )

    rerender(<Demo disabled />)
    expect(screen.getByRole("textbox", { name: "Hex color" })).toBeDisabled()
    expect(
      screen.getByRole("button", { name: "Open color picker" })
    ).toBeDisabled()
    await user.click(screen.getByRole("textbox", { name: "Hex color" }))
    expect(screen.getByRole("textbox", { name: "Hex color" })).not.toHaveFocus()
  })
})
