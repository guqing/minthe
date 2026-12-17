import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardIcon,
  CardMedia,
  CardTitle,
} from "./card"

describe("Card", () => {
  it("renders all card parts with data-slot", () => {
    render(
      <Card>
        <CardHeader icon={<span data-testid="icon" />}>
          <CardTitle>Release notes</CardTitle>
          <CardDescription>What changed this week.</CardDescription>
          <CardAction>
            <button type="button">More</button>
          </CardAction>
        </CardHeader>
        <CardFooter>
          <button type="button">Open</button>
        </CardFooter>
      </Card>
    )

    expect(document.querySelector('[data-slot="card"]')).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="card-header"]')
    ).toBeInTheDocument()
    expect(screen.getByText("Release notes")).toHaveAttribute(
      "data-slot",
      "card-title"
    )
    expect(screen.getByText("What changed this week.")).toHaveAttribute(
      "data-slot",
      "card-description"
    )
    expect(
      document.querySelector('[data-slot="card-action"]')
    ).toBeInTheDocument()
    expect(document.querySelector('[data-slot="card-icon"]')).toContainElement(
      screen.getByTestId("icon")
    )
    expect(
      document.querySelector('[data-slot="card-footer"]')
    ).toBeInTheDocument()
  })

  it("renders a stretched title link over the card", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle href="/docs/changelog" stretched>
            Changelog
          </CardTitle>
        </CardHeader>
      </Card>
    )

    const link = screen.getByRole("link", { name: "Changelog" })
    expect(link).toHaveAttribute("href", "/docs/changelog")
    expect(link).toHaveAttribute("data-slot", "card-title-link")
    expect(link).toHaveAttribute("data-stretched", "")
    expect(link).toHaveClass("after:absolute", "after:inset-0")
  })

  it("supports media, inline icon and footer CTAs", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Card>
        <CardMedia>
          <div data-testid="media" />
        </CardMedia>
        <CardHeader>
          <CardIcon data-testid="standalone-icon" />
          <CardTitle>Card title</CardTitle>
        </CardHeader>
        <CardFooter>
          <button type="button" onClick={onClick}>
            Get started
          </button>
        </CardFooter>
      </Card>
    )

    expect(screen.getByTestId("media").parentElement).toHaveAttribute(
      "data-slot",
      "card-media"
    )
    expect(screen.getByTestId("standalone-icon")).toHaveAttribute(
      "data-slot",
      "card-icon"
    )
    await user.click(screen.getByRole("button", { name: "Get started" }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
