import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  ApiKeysSection,
  BillingSection,
  DomainSetupSection,
  NotificationsSection,
  SettingsDangerZone,
  SettingsHeader,
  SettingsMain,
  SettingsScreen,
  SettingsSidebar,
  SettingsSidebarCard,
  SettingsSidebarItem,
  SettingsSidebarSection,
  SiteSection,
} from "./settings-screen"

describe("SettingsScreen layout parts", () => {
  it("renders landmarks, breadcrumb and section navigation", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()

    render(
      <SettingsScreen>
        <SettingsSidebar>
          <SettingsSidebarSection title="Project">
            <SettingsSidebarItem active icon={<span aria-hidden="true">icon</span>} onSelect={onSelect}>
              Domain setup
            </SettingsSidebarItem>
            <SettingsSidebarItem>Site</SettingsSidebarItem>
          </SettingsSidebarSection>
          <SettingsSidebarCard
            title="Site configuration"
            description="Navigation, theme, colors and logo."
          />
        </SettingsSidebar>
        <SettingsMain>
          <SettingsHeader
            breadcrumb={["Project", "Domain setup"]}
            title="Set up your custom domain"
          />
        </SettingsMain>
      </SettingsScreen>
    )

    expect(
      screen.getByRole("complementary", { name: "Settings" })
    ).toBeInTheDocument()
    expect(screen.getByRole("main")).toBeInTheDocument()
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toHaveTextContent(
      "Project"
    )
    expect(
      screen.getByRole("heading", { level: 1, name: "Set up your custom domain" })
    ).toBeInTheDocument()

    const activeItem = screen.getByRole("button", { name: "Domain setup" })
    expect(activeItem).toHaveAttribute("aria-current", "page")
    expect(activeItem).toHaveAttribute("data-active")

    await user.click(activeItem)
    expect(onSelect).toHaveBeenCalledOnce()
    expect(screen.getByRole("button", { name: /Site configuration/ })).toBeInTheDocument()
  })
})

describe("DomainSetupSection", () => {
  it("adds a domain and clears the input", async () => {
    const user = userEvent.setup()
    const onAddDomain = vi.fn()

    render(<DomainSetupSection onAddDomain={onAddDomain} />)

    const addButton = screen.getByRole("button", { name: /Add domain/ })
    expect(addButton).toBeDisabled()

    const input = screen.getByLabelText("Site address")
    await user.type(input, "docs.example.com")
    expect(addButton).toBeEnabled()

    await user.click(addButton)
    expect(onAddDomain).toHaveBeenCalledWith("docs.example.com")
    expect(screen.getByText("docs.example.com")).toBeInTheDocument()
    expect(screen.getByRole("list", { name: "Added domains" })).toBeInTheDocument()
    expect(input).toHaveValue("")
    expect(addButton).toBeDisabled()
  })
})

describe("SiteSection", () => {
  it("saves a changed project name and toggles feedback switches", async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()

    render(<SiteSection onSave={onSave} />)

    const saveButton = screen.getByRole("button", { name: "Save" })
    expect(saveButton).toBeDisabled()

    const nameInput = screen.getByLabelText("Project name")
    await user.clear(nameInput)
    await user.type(nameInput, "Docs")
    expect(saveButton).toBeEnabled()

    await user.click(saveButton)
    expect(onSave).toHaveBeenCalledWith("Docs")
    expect(screen.getByText("Saved")).toBeInTheDocument()
    expect(saveButton).toBeDisabled()

    const thumbs = screen.getByRole("switch", { name: "Thumbs rating" })
    expect(thumbs).toHaveAttribute("aria-checked", "false")
    await user.click(thumbs)
    expect(thumbs).toHaveAttribute("aria-checked", "true")
  })

  it("changes the language routing select", async () => {
    const user = userEvent.setup()
    render(<SiteSection />)

    const trigger = screen.getByRole("combobox", { name: "Language routing" })
    expect(trigger).toHaveTextContent("Auto-route by language")

    await user.click(trigger)
    await user.click(await screen.findByRole("option", { name: "Off" }))
    await waitFor(() => expect(trigger).toHaveTextContent("Off"))
  })
})

describe("BillingSection", () => {
  it("selects a plan and requests an upgrade", async () => {
    const user = userEvent.setup()
    const onUpgrade = vi.fn()
    const onPlanChange = vi.fn()

    render(
      <BillingSection
        currentPlan="free"
        defaultPlan="free"
        onUpgrade={onUpgrade}
        onPlanChange={onPlanChange}
      />
    )

    expect(screen.getByRole("radio", { name: "Free" })).toBeChecked()
    await user.click(screen.getByRole("radio", { name: "Pro" }))
    expect(onPlanChange).toHaveBeenCalledWith("pro")

    const upgrade = screen.getByRole("button", { name: "Upgrade" })
    await user.click(upgrade)
    expect(onUpgrade).toHaveBeenCalledWith("pro")
    expect(screen.getByRole("button", { name: "Current plan" })).toBeDisabled()
  })
})

describe("ApiKeysSection", () => {
  it("copies the project id and creates keys", async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })
    const onCreateKey = vi.fn()

    render(<ApiKeysSection projectId="proj_123" onCreateKey={onCreateKey} />)

    await user.click(screen.getByRole("button", { name: "Copy project ID" }))
    expect(writeText).toHaveBeenCalledWith("proj_123")
    expect(screen.getByText("Copied")).toBeInTheDocument()

    const createButtons = screen.getAllByRole("button", { name: "Create key" })
    expect(createButtons).toHaveLength(2)
    await user.click(createButtons[0]!)
    expect(onCreateKey).toHaveBeenCalledWith("admin")
    expect(screen.getByText("Admin key 1")).toBeInTheDocument()
  })
})

describe("NotificationsSection", () => {
  it("toggles a notification preference", async () => {
    const user = userEvent.setup()
    const onPreferenceChange = vi.fn()

    render(<NotificationsSection onPreferenceChange={onPreferenceChange} />)

    const control = screen.getByRole("switch", {
      name: "New comment on page",
    })
    expect(control).toHaveAttribute("aria-checked", "true")

    await user.click(control)
    expect(control).toHaveAttribute("aria-checked", "false")
    expect(onPreferenceChange).toHaveBeenCalledWith("new_comment", false)
  })
})

describe("SettingsDangerZone", () => {
  it("runs the destructive action", async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()

    render(
      <SettingsDangerZone
        description="Purge unsaved changes and force-sync with Git."
        actionLabel="Reset editor"
        onAction={onAction}
      />
    )

    expect(
      screen.getByRole("region", { name: "Danger zone" })
    ).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Reset editor" }))
    expect(onAction).toHaveBeenCalledOnce()
  })
})
