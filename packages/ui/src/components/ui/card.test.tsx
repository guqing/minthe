import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardGroup,
  CardIcon,
  CardImage,
  CardLink,
  CardTitle,
} from "./card"

describe("Card", () => {
  it("renders every part with its variant and orientation", () => {
    const { container } = render(
      <Card variant="background" orientation="vertical">
        <CardIcon>
          <span data-testid="icon" />
        </CardIcon>
        <CardImage>
          <img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" />
        </CardImage>
        <CardContent>
          <CardTitle>Release notes</CardTitle>
          <CardDescription>What changed this week.</CardDescription>
        </CardContent>
        <CardFooter>
          <button type="button">Open</button>
        </CardFooter>
      </Card>
    )

    const root = container.querySelector('[data-slot="card"]')
    expect(root).toHaveAttribute("data-variant", "background")
    expect(root).toHaveAttribute("data-orientation", "vertical")
    expect(container.querySelector('[data-slot="card-icon"]')).toContainElement(
      screen.getByTestId("icon")
    )
    expect(container.querySelector('[data-slot="card-image"]')).toBeInTheDocument()
    expect(screen.getByText("Release notes")).toHaveAttribute(
      "data-slot",
      "card-title"
    )
    expect(screen.getByText("What changed this week.")).toHaveAttribute(
      "data-slot",
      "card-description"
    )
    expect(container.querySelector('[data-slot="card-footer"]')).toBeInTheDocument()
  })

  it("renders a link and stretches it over the card", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Card>
        <CardContent>
          <CardTitle>
            <CardLink href="/docs/changelog" onClick={onClick}>
              Changelog
            </CardLink>
          </CardTitle>
        </CardContent>
      </Card>
    )

    const link = screen.getByRole("link", { name: "Changelog" })
    expect(link).toHaveAttribute("href", "/docs/changelog")
    expect(link).toHaveAttribute("data-slot", "card-link")
    expect(link).toHaveClass("after:absolute", "after:inset-0")
    await user.click(link)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it("renders a joined group as a list", () => {
    render(
      <CardGroup joined columns={2}>
        <Card>
          <CardContent>
            <CardTitle>One</CardTitle>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <CardTitle>Two</CardTitle>
          </CardContent>
        </Card>
      </CardGroup>
    )

    expect(screen.getByRole("list")).toHaveAttribute("data-slot", "card-group-grid")
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
    expect(screen.getByText("One")).toBeInTheDocument()
    expect(screen.getByText("Two")).toBeInTheDocument()
  })
})
