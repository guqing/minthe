import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Radio,
  RadioContent,
  RadioDescription,
  RadioField,
  RadioGroup,
  RadioHeader,
  RadioHint,
  RadioIndicator,
  RadioLabel,
  RadioLegend,
  RadioOption,
} from "./radio"

function Option({
  value,
  variant,
  side,
  size,
  disabled,
}: {
  value: "all" | "mentions"
  variant?: "default" | "card"
  side?: "start" | "end"
  size?: "small" | "base"
  disabled?: boolean
}) {
  const label = value === "all" ? "All activity" : "Mentions only"
  return (
    <RadioOption
      variant={variant}
      side={side}
      size={size}
      disabled={disabled}
      data-testid={`option-${value}`}
    >
      <Radio value={value} disabled={disabled}>
        <RadioIndicator />
      </Radio>
      <RadioContent>
        <RadioHeader>
          <RadioLabel>{label}</RadioLabel>
          <RadioHint>Hint</RadioHint>
        </RadioHeader>
        <RadioDescription>Description for {label}</RadioDescription>
      </RadioContent>
    </RadioOption>
  )
}

function Options() {
  return (
    <>
      <Option value="all" />
      <Option value="mentions" />
    </>
  )
}

describe("Radio", () => {
  it("selects an option on click", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <RadioGroup aria-label="Notifications" onValueChange={onValueChange}>
        <Options />
      </RadioGroup>
    )

    const all = screen.getByRole("radio", { name: "All activity" })
    await user.click(all)

    expect(all).toHaveAttribute("aria-checked", "true")
    expect(onValueChange).toHaveBeenCalled()
    expect(onValueChange.mock.calls[0][0]).toBe("all")
  })

  it("selects an option when its label is clicked", async () => {
    const user = userEvent.setup()
    render(
      <RadioGroup aria-label="Notifications">
        <Options />
      </RadioGroup>
    )

    await user.click(screen.getByText("Mentions only"))

    expect(
      screen.getByRole("radio", { name: "Mentions only" })
    ).toHaveAttribute("aria-checked", "true")
  })

  it("moves selection with the arrow keys", async () => {
    const user = userEvent.setup()
    render(
      <RadioGroup aria-label="Notifications" defaultValue="all">
        <Options />
      </RadioGroup>
    )

    const all = screen.getByRole("radio", { name: "All activity" })
    all.focus()
    await user.keyboard("{ArrowDown}")

    expect(
      screen.getByRole("radio", { name: "Mentions only" })
    ).toHaveAttribute("aria-checked", "true")
    expect(all).toHaveAttribute("aria-checked", "false")
  })

  it("does not select disabled options", async () => {
    const user = userEvent.setup()
    render(
      <RadioGroup aria-label="Notifications">
        <Option value="all" disabled />
        <Option value="mentions" />
      </RadioGroup>
    )

    const all = screen.getByRole("radio", { name: "All activity" })
    await user.click(all)
    await user.click(screen.getByText("All activity"))

    expect(all).toHaveAttribute("aria-checked", "false")
    expect(all).toBeDisabled()
  })

  it("renders the legend, hints, and descriptions", () => {
    render(
      <RadioField>
        <RadioLegend>Notification preference</RadioLegend>
        <RadioGroup aria-label="Notifications" defaultValue="all">
          <Option value="all" />
        </RadioGroup>
      </RadioField>
    )

    expect(screen.getByText("Notification preference")).toHaveAttribute(
      "data-slot",
      "radio-legend"
    )
    expect(screen.getByText("Hint")).toHaveAttribute("data-slot", "radio-hint")
    expect(screen.getByText("Description for All activity")).toHaveAttribute(
      "data-slot",
      "radio-description"
    )
  })

  it("applies option variant and side data attributes", () => {
    render(
      <RadioGroup aria-label="Notifications">
        <Option value="all" variant="card" side="end" size="base" />
      </RadioGroup>
    )

    const option = screen.getByTestId("option-all")
    expect(option).toHaveAttribute("data-variant", "card")
    expect(option).toHaveAttribute("data-control-side", "end")
    expect(option).toHaveAttribute("data-text-size", "base")
  })
})
