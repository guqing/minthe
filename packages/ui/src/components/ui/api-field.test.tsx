import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import {
  ApiField,
  ApiFieldBadges,
  ApiFieldCard,
  ApiFieldChin,
  ApiFieldClose,
  ApiFieldContent,
  ApiFieldDescription,
  ApiFieldHeader,
  ApiFieldList,
  ApiFieldName,
  ApiFieldNames,
  ApiFieldPanel,
  ApiFieldRequired,
  ApiFieldSummary,
  ApiFieldTrigger,
  ApiFieldType,
} from "./api-field"

function Demo() {
  return (
    <ApiFieldList>
      <ApiField>
        <ApiFieldCard>
          <ApiFieldContent>
            <ApiFieldHeader>
              <ApiFieldName>
                redirects
                <ApiFieldRequired>required</ApiFieldRequired>
              </ApiFieldName>
              <ApiFieldType>object[], Body</ApiFieldType>
              <ApiFieldBadges>Deprecated</ApiFieldBadges>
            </ApiFieldHeader>
            <ApiFieldDescription>Redirects to apply on publish.</ApiFieldDescription>
          </ApiFieldContent>
          <ApiFieldChin>Max 500 items</ApiFieldChin>
          <ApiFieldSummary>
            <ApiFieldNames>source*, destination*</ApiFieldNames>
            <ApiFieldTrigger>Show 2 children</ApiFieldTrigger>
          </ApiFieldSummary>
        </ApiFieldCard>
        <ApiFieldPanel aria-label="Children of redirects">
          <ApiFieldList>
            <ApiField>
              <ApiFieldCard>
                <ApiFieldContent>
                  <ApiFieldHeader>
                    <ApiFieldName>source</ApiFieldName>
                    <ApiFieldType>string</ApiFieldType>
                  </ApiFieldHeader>
                </ApiFieldContent>
              </ApiFieldCard>
            </ApiField>
          </ApiFieldList>
          <ApiFieldClose>Hide redirects</ApiFieldClose>
        </ApiFieldPanel>
      </ApiField>
    </ApiFieldList>
  )
}

describe("ApiField", () => {
  it("renders the field card and summary", () => {
    const { container } = render(<Demo />)

    expect(container.querySelector('[data-slot="api-field-list"]')).toBeInTheDocument()
    expect(container.querySelector('[data-slot="api-field-card"]')).toBeInTheDocument()
    expect(screen.getByText(/redirects/)).toHaveAttribute(
      "data-slot",
      "api-field-name"
    )
    expect(
      container.querySelector('[data-slot="api-field-required"]')
    ).toHaveTextContent("required")
    expect(screen.getByText("object[], Body")).toHaveAttribute(
      "data-slot",
      "api-field-type"
    )
    expect(screen.getByText("Deprecated")).toHaveAttribute(
      "data-slot",
      "api-field-badges"
    )
    expect(screen.getByText("Redirects to apply on publish.")).toHaveAttribute(
      "data-slot",
      "api-field-description"
    )
    expect(screen.getByText("Max 500 items")).toHaveAttribute(
      "data-slot",
      "api-field-chin"
    )
    expect(screen.getByText("source*, destination*")).toHaveAttribute(
      "data-slot",
      "api-field-names"
    )
    expect(screen.queryByText("source", { exact: true })).not.toBeInTheDocument()
  })

  it("opens and closes the child panel", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("button", { name: "Show 2 children" })
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("source", { exact: true })).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="api-field-panel"]')
    ).toHaveAttribute("aria-label", "Children of redirects")

    await user.click(screen.getByRole("button", { name: "Hide redirects" }))
    await waitFor(() =>
      expect(screen.queryByText("source", { exact: true })).not.toBeInTheDocument()
    )
  })
})
