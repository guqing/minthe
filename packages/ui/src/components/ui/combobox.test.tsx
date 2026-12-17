import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "./combobox"

const fruits = ["Apple", "Banana", "Cherry"]

function Demo(props: {
  defaultValue?: string
  value?: string
  onValueChange?: (value: string | null, details: unknown) => void
}) {
  return (
    <Combobox items={fruits} {...props}>
      <ComboboxInputGroup>
        <ComboboxInput aria-label="Fruit" placeholder="Search fruit" />
        <ComboboxClear />
        <ComboboxTrigger />
      </ComboboxInputGroup>
      <ComboboxContent>
        <ComboboxEmpty>No fruit found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

describe("Combobox", () => {
  it("opens on input click and filters as the user types", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const input = screen.getByRole("combobox", { name: "Fruit" })
    expect(input).toHaveAttribute("aria-expanded", "false")

    await user.click(input)
    expect(await screen.findByRole("listbox")).toBeInTheDocument()
    expect(screen.getByRole("option", { name: "Apple" })).toBeInTheDocument()

    await user.type(input, "ban")
    expect(
      await screen.findByRole("option", { name: "Banana" })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("option", { name: "Apple" })
    ).not.toBeInTheDocument()
  })

  it("selects an item and updates the input", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const input = screen.getByRole("combobox", { name: "Fruit" })
    await user.click(input)
    await user.click(await screen.findByRole("option", { name: "Cherry" }))

    await waitFor(() => expect(input).toHaveValue("Cherry"))
  })

  it("shows the empty state when nothing matches", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const input = screen.getByRole("combobox", { name: "Fruit" })
    await user.type(input, "zzz")
    expect(await screen.findByText("No fruit found.")).toBeInTheDocument()
  })

  it("supports keyboard selection and Escape to close", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const input = screen.getByRole("combobox", { name: "Fruit" })
    input.focus()
    await user.keyboard("{ArrowDown}")
    expect(await screen.findByRole("listbox")).toBeInTheDocument()
    await user.keyboard("{Enter}")

    await waitFor(() => expect(input).toHaveValue("Apple"))

    await user.click(input)
    expect(await screen.findByRole("listbox")).toBeInTheDocument()
    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
  })

  it("supports controlled values", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo value="Banana" onValueChange={onValueChange} />)

    const input = screen.getByRole("combobox", { name: "Fruit" })
    expect(input).toHaveValue("Banana")

    await user.click(input)
    await user.click(await screen.findByRole("option", { name: "Apple" }))

    expect(onValueChange.mock.calls[0]?.[0]).toBe("Apple")
    await waitFor(() => expect(input).toHaveValue("Banana"))
  })

  it("clears the input with the clear action", async () => {
    const user = userEvent.setup()
    render(<Demo defaultValue="Apple" />)

    const input = screen.getByRole("combobox", { name: "Fruit" })
    expect(input).toHaveValue("Apple")

    await user.click(screen.getByRole("button", { name: "Clear" }))
    await waitFor(() => expect(input).toHaveValue(""))
  })
})
