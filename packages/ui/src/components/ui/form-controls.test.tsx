import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Checkbox } from "./checkbox"
import { Field, FieldDescription, FieldLabel } from "./field"
import { Input } from "./input"
import { Label } from "./label"
import { RadioGroup, RadioGroupItem } from "./radio"
import { Switch } from "./switch"
import { Textarea } from "./textarea"

describe("form controls", () => {
  it("types into Input and Textarea", async () => {
    const user = userEvent.setup()
    render(
      <div>
        <Input aria-label="Site name" />
        <Textarea aria-label="Description" />
      </div>
    )

    await user.type(screen.getByLabelText("Site name"), "素笺")
    await user.type(screen.getByLabelText("Description"), "文档平台")

    expect(screen.getByLabelText("Site name")).toHaveValue("素笺")
    expect(screen.getByLabelText("Description")).toHaveValue("文档平台")
  })

  it("supports Input align and font props without visual classNames", () => {
    render(
      <div>
        <Input aria-label="Threshold" align="end" defaultValue={80} />
        <Input aria-label="Project ID" font="code" defaultValue="proj_123" />
      </div>
    )

    const threshold = screen.getByLabelText("Threshold")
    expect(threshold).toHaveAttribute("data-align", "end")
    expect(threshold).toHaveClass("text-right", "tabular-nums")

    const projectId = screen.getByLabelText("Project ID")
    expect(projectId).toHaveAttribute("data-font", "code")
    expect(projectId).toHaveClass("font-mono", "text-code-sm")
  })

  it("associates FieldLabel with its control", () => {
    render(
      <Field>
        <FieldLabel>Domain</FieldLabel>
        <Input />
        <FieldDescription>Add a domain after publishing.</FieldDescription>
      </Field>
    )

    expect(screen.getByLabelText("Domain")).toBeInTheDocument()
    expect(
      screen.getByText("Add a domain after publishing.")
    ).toBeInTheDocument()
  })

  it("associates Label with its control", () => {
    render(
      <div>
        <Label htmlFor="standalone-label">Name</Label>
        <input id="standalone-label" />
      </div>
    )

    expect(screen.getByLabelText("Name")).toBeInTheDocument()
  })

  it("toggles Checkbox", async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Checkbox aria-label="Publish" onCheckedChange={onCheckedChange} />)

    const checkbox = screen.getByRole("checkbox", { name: "Publish" })
    expect(checkbox).toHaveAttribute("aria-checked", "false")

    await user.click(checkbox)
    expect(checkbox).toHaveAttribute("aria-checked", "true")
    expect(onCheckedChange).toHaveBeenCalled()
  })

  it("toggles Switch", async () => {
    const user = userEvent.setup()
    render(<Switch aria-label="Assistant" />)

    const control = screen.getByRole("switch", { name: "Assistant" })
    expect(control).toHaveAttribute("aria-checked", "false")

    await user.click(control)
    expect(control).toHaveAttribute("aria-checked", "true")
  })

  it("selects one RadioGroupItem at a time", async () => {
    const user = userEvent.setup()
    render(
      <RadioGroup defaultValue="private" aria-label="Visibility">
        <label className="flex items-center gap-2">
          <RadioGroupItem value="private" />
          Private
        </label>
        <label className="flex items-center gap-2">
          <RadioGroupItem value="team" />
          Team
        </label>
      </RadioGroup>
    )

    const team = screen.getByRole("radio", { name: "Team" })
    await user.click(team)

    expect(team).toHaveAttribute("aria-checked", "true")
    expect(screen.getByRole("radio", { name: "Private" })).toHaveAttribute(
      "aria-checked",
      "false"
    )
  })
})
