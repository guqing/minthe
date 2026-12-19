import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  Changelog,
  ChangelogBody,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogMonth,
  ChangelogMonthTitle,
  ChangelogTags,
  ChangelogTitle,
  ChangelogVersion,
} from "./changelog"

describe("Changelog", () => {
  it("renders months, entries, versions, dates, and bodies", () => {
    render(
      <Changelog>
        <ChangelogMonth>
          <ChangelogMonthTitle>December 2026</ChangelogMonthTitle>
          <ChangelogEntry>
            <ChangelogHeader>
              <ChangelogVersion>v1.2.0</ChangelogVersion>
              <ChangelogTags>New</ChangelogTags>
              <ChangelogDate dateTime="2026-12-01">
                December 1, 2026
              </ChangelogDate>
            </ChangelogHeader>
            <ChangelogTitle>Content UI components</ChangelogTitle>
            <ChangelogBody>Added Alert, Card and Avatar.</ChangelogBody>
          </ChangelogEntry>
        </ChangelogMonth>
      </Changelog>
    )

    const root = document.querySelector('[data-slot="changelog"]')
    expect(root).toHaveAttribute("data-component-item", "changelog")
    expect(root).toHaveClass("minthe-changelog-root")
    expect(document.querySelector("style")).toBeInTheDocument()
    expect(screen.getByText("December 2026")).toHaveAttribute(
      "data-slot",
      "changelog-month-title"
    )
    expect(screen.getByText("v1.2.0")).toHaveAttribute(
      "data-slot",
      "changelog-version"
    )
    expect(screen.getByText("New")).toHaveAttribute(
      "data-slot",
      "changelog-tags"
    )
    expect(screen.getByText("December 1, 2026").tagName).toBe("TIME")
    expect(screen.getByText("December 1, 2026")).toHaveAttribute(
      "datetime",
      "2026-12-01"
    )
    expect(screen.getByText("Content UI components")).toHaveAttribute(
      "data-slot",
      "changelog-title"
    )
    expect(screen.getByText("Added Alert, Card and Avatar.")).toHaveAttribute(
      "data-slot",
      "changelog-body"
    )
    expect(
      document.querySelectorAll('[data-slot="changelog-entry"]')
    ).toHaveLength(1)
  })

  it("renders a span date when dateTime is omitted", () => {
    render(<ChangelogDate>Recently</ChangelogDate>)
    expect(screen.getByText("Recently").tagName).toBe("SPAN")
  })
})
