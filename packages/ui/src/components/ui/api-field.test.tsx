import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import {
  ApiField,
  ApiFieldBadges,
  ApiFieldChildren,
  ApiFieldDescription,
  ApiFieldDisclosure,
  ApiFieldDisclosureContent,
  ApiFieldDisclosureTrigger,
  ApiFieldFooter,
  ApiFieldHeader,
  ApiFieldMeta,
  ApiFieldName,
  ApiFieldType,
} from "./api-field"

function Demo() {
  return (
    <ApiField>
      <ApiFieldHeader>
        <ApiFieldName>cursor</ApiFieldName>
        <ApiFieldType>string</ApiFieldType>
        <ApiFieldBadges>Optional</ApiFieldBadges>
      </ApiFieldHeader>
      <ApiFieldDescription>Pagination cursor returned by the API.</ApiFieldDescription>
      <ApiFieldFooter>
        <ApiFieldMeta label="Default">null</ApiFieldMeta>
      </ApiFieldFooter>
      <ApiFieldDisclosure>
        <ApiFieldDisclosureTrigger>Show child fields</ApiFieldDisclosureTrigger>
        <ApiFieldDisclosureContent>
          <ApiFieldChildren>
            <ApiField>
              <ApiFieldHeader>
                <ApiFieldName>id</ApiFieldName>
                <ApiFieldType>string</ApiFieldType>
              </ApiFieldHeader>
            </ApiField>
          </ApiFieldChildren>
        </ApiFieldDisclosureContent>
      </ApiFieldDisclosure>
    </ApiField>
  )
}

describe("ApiField", () => {
  it("renders the card, header, description and footer strips", () => {
    const { container } = render(<Demo />)

    expect(container.querySelector('[data-slot="api-field"]')).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="api-field-header"]')
    ).toBeInTheDocument()
    expect(screen.getByText("cursor")).toHaveAttribute(
      "data-slot",
      "api-field-name"
    )
    expect(screen.getByText("string")).toHaveAttribute(
      "data-slot",
      "api-field-type"
    )
    expect(screen.getByText("Optional")).toHaveAttribute(
      "data-slot",
      "api-field-badges"
    )
    expect(
      screen.getByText("Pagination cursor returned by the API.")
    ).toHaveAttribute("data-slot", "api-field-description")
    expect(container.querySelector('[data-slot="api-field-footer"]')).toBeInTheDocument()
    expect(container.querySelector('[data-slot="api-field-meta"]')).toHaveTextContent(
      "Defaultnull"
    )
  })

  it("expands and collapses child fields with click and keyboard", async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo />)

    const trigger = screen.getByRole("button", { name: "Show child fields" })
    expect(trigger.tagName).toBe("BUTTON")
    expect(trigger).toHaveAttribute("data-slot", "button")
    expect(trigger).toHaveAttribute(
      "data-component",
      "api-field-disclosure-trigger"
    )
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(
      container.querySelector(
        '[data-slot="collapsible"][data-component="api-field-disclosure"]'
      )
    ).toBeInTheDocument()
    expect(container.querySelector('[data-slot="api-field-children"]')).not.toBeInTheDocument()

    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(trigger).toHaveAttribute("data-panel-open")
    expect(screen.getByText("id")).toBeInTheDocument()
    expect(container.querySelector('[data-slot="api-field-children"]')).toBeInTheDocument()
    expect(
      container.querySelector(
        '[data-slot="collapsible-content"][data-component="api-field-disclosure-content"]'
      )
    ).toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="api-field-disclosure-inner"]')
    ).toHaveAttribute("data-slot", "api-field-disclosure-inner")

    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    await waitFor(() =>
      expect(screen.queryByText("id")).not.toBeInTheDocument()
    )

    trigger.focus()
    await user.keyboard("{Enter}")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("id")).toBeInTheDocument()

    await user.keyboard(" ")
    expect(trigger).toHaveAttribute("aria-expanded", "false")
  })
})
