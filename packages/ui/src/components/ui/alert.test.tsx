import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Alert,
  AlertAction,
  AlertActions,
  AlertClose,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "./alert"

describe("Alert", () => {
  it("renders without a role by default and exposes parts", () => {
    render(
      <Alert variant="warning">
        <AlertContent>
          <AlertTitle variant="warning">Unpublished changes</AlertTitle>
          <AlertDescription>Visitors see your edits.</AlertDescription>
        </AlertContent>
        <AlertActions>
          <AlertClose>Dismiss</AlertClose>
          <AlertAction>Publish</AlertAction>
        </AlertActions>
      </Alert>
    )

    const root = document.querySelector('[data-slot="alert"]') as HTMLElement
    expect(root).toBeInTheDocument()
    expect(root).not.toHaveAttribute("role")
    expect(root).toHaveAttribute("data-variant", "warning")
    expect(root).toHaveAttribute("data-layout", "default")
    expect(screen.getByText("Unpublished changes")).toBeInTheDocument()
    expect(
      document.querySelector('[data-component-item="alert-icon"] svg')
    ).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Dismiss" })).toHaveAttribute(
      "data-component-item",
      "alert-close"
    )
    expect(screen.getByRole("button", { name: "Publish" })).toHaveAttribute(
      "data-component-item",
      "alert-action"
    )
  })

  it("renders every variant with its surface class", () => {
    render(
      <div>
        {(
          ["default", "destructive", "success", "warning", "info"] as const
        ).map((variant) => (
          <Alert key={variant} variant={variant}>
            <AlertContent>
              <AlertTitle variant={variant}>{variant}</AlertTitle>
            </AlertContent>
          </Alert>
        ))}
      </div>
    )

    expect(
      document.querySelector('[data-slot="alert"][data-variant="default"]')
    ).toHaveClass("bg-surface-main-surface-2")
    expect(
      document.querySelector('[data-slot="alert"][data-variant="destructive"]')
    ).toHaveClass("bg-surface-alert-destructive")
    expect(
      document.querySelector('[data-slot="alert"][data-variant="success"]')
    ).toHaveClass("bg-surface-alert-success")
    expect(
      document.querySelector('[data-slot="alert"][data-variant="warning"]')
    ).toHaveClass("bg-surface-alert-warning")
    expect(
      document.querySelector('[data-slot="alert"][data-variant="info"]')
    ).toHaveClass("bg-surface-alert-info")
  })

  it("supports banner layout with an icon close button", () => {
    render(
      <Alert layout="banner" variant="destructive">
        <AlertContent>
          <AlertTitle variant="destructive">Deploy failed</AlertTitle>
        </AlertContent>
        <AlertActions>
          <AlertAction>Retry</AlertAction>
          <AlertClose>Dismiss</AlertClose>
        </AlertActions>
      </Alert>
    )

    const root = document.querySelector('[data-slot="alert"]') as HTMLElement
    expect(root).toHaveAttribute("data-layout", "banner")
    expect(
      document.querySelector('[data-component-item="alert-close-icon"]')
    ).toBeInTheDocument()
  })

  it("supports custom icons and a null icon", () => {
    const { rerender } = render(
      <Alert>
        <AlertContent>
          <AlertTitle icon={<span data-testid="custom-icon" />}>
            Working
          </AlertTitle>
        </AlertContent>
      </Alert>
    )
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument()

    rerender(
      <Alert>
        <AlertContent>
          <AlertTitle icon={null}>No icon</AlertTitle>
        </AlertContent>
      </Alert>
    )
    expect(
      document.querySelector('[data-component-item="alert-icon"]')
    ).not.toBeInTheDocument()
  })

  it("fires action and close clicks", async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    const onAction = vi.fn()
    render(
      <Alert>
        <AlertContent>
          <AlertTitle>Notice</AlertTitle>
        </AlertContent>
        <AlertActions>
          <AlertClose onClick={onClose}>Dismiss</AlertClose>
          <AlertAction onClick={onAction}>Publish</AlertAction>
        </AlertActions>
      </Alert>
    )
    await user.click(screen.getByRole("button", { name: "Dismiss" }))
    await user.click(screen.getByRole("button", { name: "Publish" }))
    expect(onClose).toHaveBeenCalledOnce()
    expect(onAction).toHaveBeenCalledOnce()
  })

  it("omits the description when children are null", () => {
    render(
      <Alert>
        <AlertContent>
          <AlertDescription>{null}</AlertDescription>
        </AlertContent>
      </Alert>
    )
    expect(
      document.querySelector('[data-component-item="alert-description"]')
    ).not.toBeInTheDocument()
  })
})
