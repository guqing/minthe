import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Button } from "./button"
import {
  Tooltip,
  TooltipDescription,
  TooltipLink,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTitle,
  TooltipTrigger,
} from "./tooltip"

describe("Tooltip", () => {
  it("shows a label tooltip", async () => {
    render(
      <TooltipProvider>
        <Tooltip defaultOpen>
          <TooltipTrigger
            render={
              <Button aria-label="Edit page" size="base" variant="secondary">
                Edit
              </Button>
            }
          />
          <TooltipPortal>
            <TooltipPositioner>
              <TooltipPopup>
                <TooltipTitle>Edit page</TooltipTitle>
              </TooltipPopup>
            </TooltipPositioner>
          </TooltipPortal>
        </Tooltip>
      </TooltipProvider>
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-component-item="tooltip-popup"]')
      ).toHaveTextContent("Edit page")
    )
  })

  it("describes a string trigger for type=description", () => {
    render(
      <Tooltip type="description">
        <TooltipTrigger iconRight>rate limit</TooltipTrigger>
        <TooltipPortal>
          <TooltipPositioner>
            <TooltipPopup>
              <TooltipDescription>100 requests per minute.</TooltipDescription>
            </TooltipPopup>
          </TooltipPositioner>
        </TooltipPortal>
      </Tooltip>
    )
    const trigger = screen.getByRole("button", { name: /rate limit/ })
    expect(trigger).toHaveAttribute("data-component-item", "tooltip-trigger")
    const describedBy = trigger.getAttribute("aria-describedby")
    expect(describedBy).toBeTruthy()
    expect(document.getElementById(describedBy as string)).toHaveTextContent(
      "100 requests per minute."
    )
    expect(
      document.querySelector('[data-component-item="tooltip-trigger-icon"]')
    ).toBeInTheDocument()
  })

  it("renders a link preview with the formatted href", async () => {
    const user = userEvent.setup()
    render(
      <TooltipLink href="https://mintlify.com/docs/quickstart" iconRight>
        the quickstart
      </TooltipLink>
    )
    const link = screen.getByRole("link", { name: /the quickstart/ })
    expect(link).toHaveAttribute("target", "_blank")
    expect(link).toHaveAttribute("rel", "noopener")
    expect(link).toHaveAttribute("data-component-item", "tooltip-link")

    await user.hover(link)
    await waitFor(() =>
      expect(
        document.querySelector('[data-component-item="tooltip-popup"]')
      ).toHaveTextContent("mintlify.com/docs/quickstart")
    )
  })
})
