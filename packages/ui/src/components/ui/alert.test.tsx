import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "./alert"

describe("Alert", () => {
  it("renders a default alert with title and description", () => {
    render(
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Something happened.</AlertDescription>
      </Alert>
    )

    const alert = screen.getByRole("alert")
    expect(alert).toHaveAttribute("data-slot", "alert")
    expect(alert).toHaveAttribute("data-variant", "default")
    expect(screen.getByText("Heads up")).toHaveAttribute(
      "data-slot",
      "alert-title"
    )
    expect(screen.getByText("Something happened.")).toHaveAttribute(
      "data-slot",
      "alert-description"
    )
  })

  it("renders semantic variants with their surface tokens", () => {
    render(
      <div>
        <Alert variant="destructive">Delete failed</Alert>
        <Alert variant="success">Published</Alert>
        <Alert variant="warning">Needs review</Alert>
        <Alert variant="info">New version</Alert>
      </div>
    )

    const alerts = screen.getAllByRole("alert")
    expect(alerts[0]).toHaveClass("bg-destructive-surface")
    expect(alerts[1]).toHaveClass("bg-success-surface")
    expect(alerts[2]).toHaveClass("bg-warning-surface")
    expect(alerts[3]).toHaveClass("bg-info-surface")
  })

  it("supports banner styling and action clicks", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Alert variant="info" banner>
        <AlertTitle>New release</AlertTitle>
        <AlertDescription>Version 2 is available.</AlertDescription>
        <AlertAction onClick={onClick}>Read notes</AlertAction>
      </Alert>
    )

    const alert = screen.getByRole("alert")
    expect(alert).toHaveAttribute("data-banner", "")
    expect(alert).toHaveClass("rounded-none")

    const action = screen.getByRole("button", { name: "Read notes" })
    expect(action).toHaveAttribute("data-slot", "alert-action")
    await user.click(action)
    expect(onClick).toHaveBeenCalledOnce()
  })
})
