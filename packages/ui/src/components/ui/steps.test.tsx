import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  Steps,
  StepsContent,
  StepsDescription,
  StepsItem,
  StepsMarker,
  StepsTitle,
} from "./steps"

function Demo({ variant }: { variant?: "timeline" | "divided" }) {
  return (
    <Steps variant={variant}>
      <StepsItem>
        <StepsMarker />
        <StepsContent>
          <StepsTitle>Install</StepsTitle>
          <StepsDescription>Add the package.</StepsDescription>
        </StepsContent>
      </StepsItem>
      <StepsItem>
        <StepsMarker>
          <svg aria-hidden="true" />
        </StepsMarker>
        <StepsContent>
          <StepsTitle>Configure</StepsTitle>
        </StepsContent>
      </StepsItem>
    </Steps>
  )
}

describe("Steps", () => {
  it("renders an ordered timeline with automatic numbering", () => {
    render(<Demo />)

    const list = screen.getByRole("list")
    expect(list.tagName).toBe("OL")
    expect(list).toHaveAttribute("data-slot", "steps")
    expect(list).toHaveAttribute("data-variant", "timeline")
    expect(list).toHaveAttribute("start", "1")

    const items = screen.getAllByRole("listitem")
    expect(items).toHaveLength(2)
    expect(
      document.querySelectorAll('[data-component-item="steps-marker"]')
    ).toHaveLength(2)
    expect(
      document.querySelector('[data-component-item="steps-marker-symbol"]')
    ).toHaveTextContent("")
    expect(screen.getByText("Install")).toHaveAttribute(
      "data-component-item",
      "steps-title"
    )
    expect(screen.getByText("Add the package.")).toHaveAttribute(
      "data-component-item",
      "steps-description"
    )
  })

  it("supports divided rows and a start number", () => {
    render(
      <Steps background start={4} variant="divided">
        <StepsItem>
          <StepsMarker />
          <StepsContent>
            <StepsTitle>Retry</StepsTitle>
          </StepsContent>
        </StepsItem>
      </Steps>
    )

    const list = screen.getByRole("list")
    expect(list).toHaveAttribute("data-variant", "divided")
    expect(list).toHaveAttribute("start", "4")
    expect(list).toHaveStyle({ counterReset: "minthe-steps 3" })
  })
})
