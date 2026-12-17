import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  Steps,
  StepsContent,
  StepsDescription,
  StepsIndicator,
  StepsItem,
  StepsTitle,
} from "./steps"

describe("Steps", () => {
  it("renders an ordered timeline with automatic numbering", () => {
    render(
      <Steps>
        <StepsItem status="complete">
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>Install</StepsTitle>
            <StepsDescription>Add the package.</StepsDescription>
          </StepsContent>
        </StepsItem>
        <StepsItem status="current">
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>Configure</StepsTitle>
            <StepsDescription>Set your tokens.</StepsDescription>
          </StepsContent>
        </StepsItem>
        <StepsItem>
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>Publish</StepsTitle>
          </StepsContent>
        </StepsItem>
      </Steps>
    )

    const list = screen.getByRole("list")
    expect(list.tagName).toBe("OL")
    expect(list).toHaveAttribute("data-slot", "steps")
    expect(list).toHaveAttribute("data-variant", "timeline")

    const items = screen.getAllByRole("listitem")
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveAttribute("data-status", "complete")
    expect(items[1]).toHaveAttribute("data-status", "current")

    const indicators = document.querySelectorAll(
      '[data-slot="steps-indicator"]'
    )
    expect(indicators[0]).toHaveTextContent("1")
    expect(indicators[1]).toHaveTextContent("2")
    expect(indicators[2]).toHaveTextContent("3")
    expect(screen.getByText("Install")).toHaveAttribute(
      "data-slot",
      "steps-title"
    )
    expect(screen.getByText("Add the package.")).toHaveAttribute(
      "data-slot",
      "steps-description"
    )
  })

  it("supports divided rows, explicit indexes and custom indicators", () => {
    render(
      <Steps variant="divided">
        <StepsItem index={4} status="error">
          <StepsIndicator>!</StepsIndicator>
          <StepsContent>
            <StepsTitle>Retry</StepsTitle>
          </StepsContent>
        </StepsItem>
      </Steps>
    )

    const list = screen.getByRole("list")
    expect(list).toHaveAttribute("data-variant", "divided")
    const item = screen.getByRole("listitem")
    expect(item).toHaveAttribute("data-status", "error")
    expect(screen.getByText("!")).toHaveAttribute("data-status", "error")
  })
})
