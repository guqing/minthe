import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Embed,
  EmbedAction,
  EmbedContent,
  EmbedDescription,
  EmbedIcon,
  EmbedMeta,
  EmbedTitle,
} from "./embed"

describe("Embed", () => {
  it("renders a file card with all low-level parts", () => {
    render(
      <Embed>
        <EmbedIcon>
          <span data-testid="file-icon" />
        </EmbedIcon>
        <EmbedContent>
          <EmbedTitle>design-system.pdf</EmbedTitle>
          <EmbedDescription>Brand guidelines, 2026 edition.</EmbedDescription>
          <EmbedMeta>2.4 MB · PDF</EmbedMeta>
        </EmbedContent>
        <EmbedAction>↗</EmbedAction>
      </Embed>
    )

    expect(document.querySelector('[data-slot="embed"]')).toHaveAttribute(
      "data-slot",
      "embed"
    )
    expect(document.querySelector('[data-slot="embed-icon"]')).toContainElement(
      screen.getByTestId("file-icon")
    )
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
    expect(document.querySelector('[data-slot="embed-action"]')).toHaveTextContent(
      "↗"
    )
  })

  it("renders a link card through the render prop and handles clicks", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault())

    render(
      <Embed
        interactive
        render={<a href="https://minthe.dev" />}
        onClick={onClick}
      >
        <EmbedContent>
          <EmbedTitle>Minthe docs</EmbedTitle>
          <EmbedMeta>minthe.dev</EmbedMeta>
        </EmbedContent>
      </Embed>
    )

    const link = screen.getByRole("link", { name: /Minthe docs/ })
    expect(link).toHaveAttribute("href", "https://minthe.dev")
    expect(link).toHaveAttribute("data-slot", "embed")
    expect(link).toHaveAttribute("data-interactive", "")

    await user.click(link)
    expect(onClick).toHaveBeenCalledOnce()
  })
})
