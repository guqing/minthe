import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { SiteConfigScreen } from "./site-config-screen"

const SECTION_LABELS = [
  "General",
  "Styling",
  "Branding",
  "Typography",
  "Navbar",
  "Footer",
  "Banner",
  "Codeblocks",
  "Navigation",
  "API reference",
  "Redirects",
  "SEO",
  "Analytics",
  "404",
  "Variables",
]

describe("SiteConfigScreen", () => {
  it("renders the section sidebar and updates the live preview", async () => {
    const user = userEvent.setup()
    const onSectionChange = vi.fn()

    render(<SiteConfigScreen onSectionChange={onSectionChange} />)

    expect(screen.getByRole("heading", { level: 1, name: "General" })).toBeInTheDocument()
    const nav = screen.getByRole("navigation", {
      name: "Site configuration sections",
    })
    for (const label of SECTION_LABELS) {
      expect(within(nav).getByRole("button", { name: label })).toBeInTheDocument()
    }
    expect(within(nav).getByRole("button", { name: "General" })).toHaveAttribute(
      "aria-current",
      "page"
    )

    const preview = screen.getByRole("region", { name: "Live preview" })
    expect(within(preview).getAllByText("Mintlify Starter Kit").length).toBeGreaterThan(0)

    const nameInput = screen.getByLabelText("Name")
    await user.clear(nameInput)
    await user.type(nameInput, "Docs")
    expect(within(preview).getAllByText("Docs").length).toBeGreaterThan(0)

    await user.click(within(nav).getByRole("button", { name: "Styling" }))
    expect(onSectionChange).toHaveBeenCalledWith("styling")
    expect(screen.getByRole("heading", { level: 1, name: "Styling" })).toBeInTheDocument()
    expect(within(nav).getByRole("button", { name: "Styling" })).toHaveAttribute(
      "aria-current",
      "page"
    )

    const themeTrigger = screen.getByRole("combobox", { name: "Theme" })
    await user.click(themeTrigger)
    await user.click(await screen.findByRole("option", { name: "Luxe" }))
    await waitFor(() =>
      expect(within(preview).getByText("luxe")).toBeInTheDocument()
    )

    const modeToggle = screen.getByRole("switch", {
      name: "Show light & dark toggle",
    })
    expect(modeToggle).toHaveAttribute("aria-checked", "true")
    await user.click(modeToggle)
    expect(modeToggle).toHaveAttribute("aria-checked", "false")
    expect(within(preview).queryByText("system")).not.toBeInTheDocument()
  })

  it("toggles banner visibility and reflects it in the preview", async () => {
    const user = userEvent.setup()
    render(<SiteConfigScreen defaultSection="banner" />)

    const preview = screen.getByRole("region", { name: "Live preview" })
    expect(
      within(preview).queryByText("New: Mintlify Agent is now available.")
    ).not.toBeInTheDocument()

    const bannerSwitch = screen.getByRole("switch", { name: "Show banner" })
    await user.click(bannerSwitch)
    expect(bannerSwitch).toHaveAttribute("aria-checked", "true")
    expect(
      within(preview).getByText("New: Mintlify Agent is now available.")
    ).toBeInTheDocument()

    const messageInput = screen.getByLabelText("Banner message")
    await user.clear(messageInput)
    await user.type(messageInput, "Release notes")
    expect(within(preview).getByText("Release notes")).toBeInTheDocument()
  })

  it("switches source mode to the docs.json source view", async () => {
    const user = userEvent.setup()
    const onSourceModeChange = vi.fn()

    render(<SiteConfigScreen onSourceModeChange={onSourceModeChange} />)

    const sourceSwitch = screen.getByRole("switch", { name: "Source mode" })
    expect(sourceSwitch).toHaveAttribute("aria-checked", "false")
    await user.click(sourceSwitch)
    expect(onSourceModeChange).toHaveBeenCalledWith(true)

    const source = screen.getByRole("region", {
      name: "Site configuration source",
    })
    expect(source).toHaveTextContent('"name": "Mintlify Starter Kit"')
    expect(screen.queryByLabelText("Name")).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Redirects" }))
    expect(sourceSwitch).toHaveAttribute("aria-checked", "false")
    expect(
      screen.getByRole("heading", { level: 1, name: "Redirects" })
    ).toBeInTheDocument()
  })

  it("calls onChange with the full config when a field changes", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<SiteConfigScreen defaultSection="styling" onChange={onChange} />)

    await user.click(
      screen.getByRole("switch", { name: "Show light & dark toggle" })
    )

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Mintlify Starter Kit",
        theme: "mint",
        showModeToggle: false,
      })
    )
  })

  it("adds redirects, navigation items and variables", async () => {
    const user = userEvent.setup()
    render(<SiteConfigScreen />)

    await user.click(screen.getByRole("button", { name: "Redirects" }))
    expect(screen.getByText("No redirects yet.")).toBeInTheDocument()
    const addRedirect = screen.getByRole("button", { name: "Add redirect" })
    expect(addRedirect).toBeDisabled()
    await user.type(screen.getByLabelText("Source path"), "/old-page")
    await user.type(screen.getByLabelText("Destination"), "/new-page")
    await user.click(addRedirect)
    const redirects = screen.getByRole("list", { name: "Redirects" })
    expect(within(redirects).getByText("/old-page → /new-page")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Navigation" }))
    const navList = screen.getByRole("list", { name: "Navigation items" })
    expect(within(navList).getByText("Introduction")).toBeInTheDocument()
    await user.type(screen.getByLabelText("Navigation item"), "API")
    await user.click(screen.getByRole("button", { name: "Add item" }))
    const preview = screen.getByRole("region", { name: "Live preview" })
    expect(within(preview).getByText("API")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Variables" }))
    expect(screen.getByText("No variables yet.")).toBeInTheDocument()
    await user.type(screen.getByLabelText("Variable key"), "API_URL")
    await user.type(screen.getByLabelText("Variable value"), "https://api.example.com")
    await user.click(screen.getByRole("button", { name: "Add variable" }))
    const variables = screen.getByRole("list", { name: "Variables" })
    expect(within(variables).getByText(/API_URL/)).toBeInTheDocument()
  })
})
