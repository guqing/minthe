import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  Changelog,
  ChangelogContent,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogTitle,
  ChangelogVersion,
} from "./changelog"

describe("Changelog", () => {
  it("renders a release timeline with ordered entries", () => {
    render(
      <Changelog>
        <ChangelogEntry>
          <ChangelogHeader>
            <ChangelogVersion>v1.2.0</ChangelogVersion>
            <ChangelogDate dateTime="2026-12-01">December 1, 2026</ChangelogDate>
          </ChangelogHeader>
          <ChangelogTitle>Content UI components</ChangelogTitle>
          <ChangelogContent>Added Alert, Card and Avatar.</ChangelogContent>
        </ChangelogEntry>
        <ChangelogEntry>
          <ChangelogHeader>
            <ChangelogVersion>v1.1.0</ChangelogVersion>
            <ChangelogDate dateTime="2026-11-01">November 1, 2026</ChangelogDate>
          </ChangelogHeader>
          <ChangelogTitle>Navigation</ChangelogTitle>
        </ChangelogEntry>
      </Changelog>
    )

    const list = screen.getByRole("list")
    expect(list.tagName).toBe("OL")
    expect(list).toHaveAttribute("data-slot", "changelog")
    expect(screen.getAllByRole("listitem")).toHaveLength(2)

    expect(screen.getByText("v1.2.0")).toHaveAttribute(
      "data-slot",
      "changelog-version"
    )
    const date = screen.getByText("December 1, 2026")
    expect(date.tagName).toBe("TIME")
    expect(date).toHaveAttribute("datetime", "2026-12-01")

    const heading = screen.getByRole("heading", { name: "Content UI components" })
    expect(heading).toHaveAttribute("data-slot", "changelog-title")
    expect(screen.getByText("Added Alert, Card and Avatar.")).toHaveAttribute(
      "data-slot",
      "changelog-content"
    )
    expect(
      document.querySelector('[data-slot="changelog-header"]')
    ).toBeInTheDocument()
  })
})
