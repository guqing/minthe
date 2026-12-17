import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { TrialBar } from "./trial-bar"

describe("TrialBar", () => {
  it("renders the message and runs Explore plans", async () => {
    const user = userEvent.setup()
    const onExplorePlans = vi.fn()
    render(<TrialBar onExplorePlans={onExplorePlans} />)

    expect(
      screen.getByText(/You're on a trial/i)
    ).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Explore plans" }))
    expect(onExplorePlans).toHaveBeenCalledTimes(1)
  })

  it("dismisses itself and reports the change", async () => {
    const user = userEvent.setup()
    const onDismiss = vi.fn()
    const onVisibleChange = vi.fn()
    render(
      <TrialBar onDismiss={onDismiss} onVisibleChange={onVisibleChange} />
    )

    await user.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(onVisibleChange).toHaveBeenCalledWith(false)
    expect(
      document.querySelector('[data-slot="trial-bar"]')
    ).not.toBeInTheDocument()
  })

  it("respects a controlled visible prop", () => {
    const { rerender } = render(<TrialBar visible />)
    expect(
      document.querySelector('[data-slot="trial-bar"]')
    ).toBeInTheDocument()

    rerender(<TrialBar visible={false} />)
    expect(
      document.querySelector('[data-slot="trial-bar"]')
    ).not.toBeInTheDocument()
  })
})
