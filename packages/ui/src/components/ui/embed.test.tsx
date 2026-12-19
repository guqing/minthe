import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Embed,
  EmbedContent,
  EmbedDescription,
  EmbedIcon,
  EmbedKind,
  EmbedLink,
  EmbedMeta,
  EmbedThumbnail,
  EmbedTile,
  EmbedTitle,
} from "./embed"

describe("Embed", () => {
  it("renders a file card with a tile, content, and metadata", () => {
    const { container } = render(
      <Embed>
        <EmbedTile />
        <EmbedContent>
          <EmbedTitle>design-system.pdf</EmbedTitle>
          <EmbedDescription>Brand guidelines, 2026 edition.</EmbedDescription>
          <EmbedMeta>2.4 MB · PDF</EmbedMeta>
        </EmbedContent>
      </Embed>
    )

    expect(container.querySelector('[data-slot="embed"]')).toHaveAttribute(
      "data-component-item",
      "embed"
    )
    expect(container.querySelector('[data-slot="embed-tile"]')).toBeInTheDocument()
    expect(screen.getByText("design-system.pdf")).toHaveAttribute(
      "data-slot",
      "embed-title"
    )
    expect(screen.getByText("Brand guidelines, 2026 edition.")).toHaveAttribute(
      "data-slot",
      "embed-description"
    )
    expect(screen.getByText("2.4 MB · PDF")).toHaveAttribute(
      "data-slot",
      "embed-meta"
    )
  })

  it("renders an icon, kind, and thumbnail", () => {
    const { container } = render(
      <Embed>
        <EmbedIcon>
          <span data-testid="icon" />
        </EmbedIcon>
        <EmbedContent>
          <EmbedTitle>Minthe</EmbedTitle>
          <EmbedMeta>
            <EmbedKind>Website</EmbedKind>
          </EmbedMeta>
        </EmbedContent>
        <EmbedThumbnail>
          <img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" />
        </EmbedThumbnail>
      </Embed>
    )

    expect(container.querySelector('[data-slot="embed-icon"]')).toContainElement(
      screen.getByTestId("icon")
    )
    expect(screen.getByText("Website")).toHaveAttribute(
      "data-slot",
      "embed-kind"
    )
    expect(
      container.querySelector('[data-slot="embed-thumbnail"] img')
    ).toBeInTheDocument()
  })

  it("renders a link card and marks broken embeds", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    const { container } = render(
      <Embed broken>
        <EmbedContent>
          <EmbedTitle>
            <EmbedLink href="https://example.com" onClick={onClick}>
              Minthe docs
            </EmbedLink>
          </EmbedTitle>
          <EmbedMeta>example.com</EmbedMeta>
        </EmbedContent>
      </Embed>
    )

    expect(container.querySelector('[data-slot="embed"]')).toHaveAttribute(
      "data-broken"
    )
    const link = screen.getByRole("link", { name: "Minthe docs" })
    expect(link).toHaveAttribute("href", "https://example.com")
    expect(link).toHaveAttribute("data-slot", "embed-link")
    await user.click(link)
    expect(onClick).toHaveBeenCalledOnce()
  })
})
