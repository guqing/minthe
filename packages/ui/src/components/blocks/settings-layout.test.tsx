import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { SettingsLayout } from "./settings-layout"

describe("SettingsLayout", () => {
  it("renders rail, navigation sections, and content slot", () => {
    render(
      <SettingsLayout>
        <h1>Site settings</h1>
      </SettingsLayout>
    )

    expect(document.querySelector('[data-slot="rail"]')).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "Project" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "Organization" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "Personal" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "Site settings" })
    ).toBeInTheDocument()

    expect(
      screen.getByRole("button", { name: "Domain setup" })
    ).toHaveAttribute("aria-current", "page")
  })

  it("switches the active item and calls onSelect", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <SettingsLayout onSelect={onSelect}>
        <p>Content</p>
      </SettingsLayout>
    )

    const members = screen.getByRole("button", { name: "Members" })
    await user.click(members)
    expect(members).toHaveAttribute("aria-current", "page")
    expect(
      screen.getByRole("button", { name: "Domain setup" })
    ).not.toHaveAttribute("aria-current")
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: "members" })
    )
  })

  it("supports custom sections and hidden rail", () => {
    render(
      <SettingsLayout
        rail={null}
        title="Workspace"
        sections={[
          {
            id: "general",
            label: "General",
            items: [{ id: "overview", label: "Overview" }],
          },
        ]}
      >
        <p>Custom content</p>
      </SettingsLayout>
    )

    expect(document.querySelector('[data-slot="rail"]')).not.toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "Workspace" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Overview" })
    ).toHaveAttribute("aria-current", "page")
  })
})
