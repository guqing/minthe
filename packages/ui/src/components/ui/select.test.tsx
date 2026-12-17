import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./select"

const items = {
  gala: "Gala",
  fuji: "Fuji",
  honeycrisp: "Honeycrisp",
}

function Demo(props: {
  defaultValue?: string
  value?: string
  onValueChange?: (value: string | null, details: unknown) => void
}) {
  return (
    <Select items={items} {...props}>
      <SelectTrigger aria-label="Apple">
        <SelectValue placeholder="Select apple" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Popular</SelectLabel>
          <SelectItem value="gala">Gala</SelectItem>
          <SelectItem value="fuji">Fuji</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectItem value="honeycrisp">Honeycrisp</SelectItem>
      </SelectContent>
    </Select>
  )
}

describe("Select", () => {
  it("opens by click, selects an option, and closes", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("combobox", { name: "Apple" })
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    await user.click(trigger)
    expect(await screen.findByRole("listbox")).toBeInTheDocument()
    expect(screen.getByRole("option", { name: "Gala" })).toBeInTheDocument()
    expect(screen.getByText("Popular")).toBeInTheDocument()

    await user.click(screen.getByRole("option", { name: "Fuji" }))
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    expect(trigger).toHaveTextContent("Fuji")
  })

  it("supports keyboard opening and Escape to close", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("combobox", { name: "Apple" })
    trigger.focus()
    await user.keyboard("{Enter}")

    expect(await screen.findByRole("listbox")).toBeInTheDocument()
    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    expect(trigger).toHaveFocus()
  })

  it("selects with the keyboard", async () => {
    const user = userEvent.setup()
    render(<Demo defaultValue="gala" />)

    const trigger = screen.getByRole("combobox", { name: "Apple" })
    expect(trigger).toHaveTextContent("Gala")

    trigger.focus()
    await user.keyboard("{ArrowDown}")
    expect(await screen.findByRole("listbox")).toBeInTheDocument()
    await user.keyboard("{ArrowDown}{Enter}")

    await waitFor(() => expect(trigger).toHaveTextContent("Fuji"))
  })

  it("supports controlled values without mutating local display", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo value="fuji" onValueChange={onValueChange} />)

    const trigger = screen.getByRole("combobox", { name: "Apple" })
    expect(trigger).toHaveTextContent("Fuji")

    await user.click(trigger)
    await user.click(await screen.findByRole("option", { name: "Gala" }))

    expect(onValueChange).toHaveBeenCalled()
    expect(onValueChange.mock.calls[0]?.[0]).toBe("gala")
    expect(trigger).toHaveTextContent("Fuji")
  })
})
