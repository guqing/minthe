import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  AssistantConfigScreen,
  AssistantTrialBanner,
} from "./assistant-config-screen"

describe("AssistantTrialBanner", () => {
  it("explores plans and dismisses", async () => {
    const user = userEvent.setup()
    const onExplorePlans = vi.fn()
    const onDismiss = vi.fn()

    render(
      <AssistantTrialBanner
        onExplorePlans={onExplorePlans}
        onDismiss={onDismiss}
      />
    )

    expect(screen.getByRole("region", { name: "Trial" })).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Explore plans" }))
    expect(onExplorePlans).toHaveBeenCalledOnce()
    await user.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(onDismiss).toHaveBeenCalledOnce()
  })
})

describe("AssistantConfigScreen", () => {
  it("toggles assistant, contact form and dismisses the trial banner", async () => {
    const user = userEvent.setup()
    const onExplorePlans = vi.fn()

    render(<AssistantConfigScreen onExplorePlans={onExplorePlans} />)

    expect(
      screen.getByRole("complementary", { name: "Assistant navigation" })
    ).toBeInTheDocument()

    const assistantSwitch = screen.getByRole("switch", { name: "Assistant" })
    expect(assistantSwitch).toHaveAttribute("aria-checked", "true")
    expect(screen.getByText("Enabled")).toBeInTheDocument()

    await user.click(assistantSwitch)
    expect(assistantSwitch).toHaveAttribute("aria-checked", "false")
    expect(screen.getByText("Disabled")).toBeInTheDocument()

    const contactSwitch = screen.getByRole("switch", { name: "Contact form" })
    expect(contactSwitch).toHaveAttribute("aria-checked", "false")
    await user.click(contactSwitch)
    expect(contactSwitch).toHaveAttribute("aria-checked", "true")

    await user.click(screen.getByRole("button", { name: "Explore plans" }))
    expect(onExplorePlans).toHaveBeenCalledOnce()
    await user.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(screen.queryByRole("region", { name: "Trial" })).not.toBeInTheDocument()
  })

  it("saves support and sales emails", async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()

    render(<AssistantConfigScreen onSave={onSave} />)

    const save = screen.getByRole("button", { name: "Save changes" })
    expect(save).toBeDisabled()

    const support = screen.getByLabelText("Support email")
    await user.clear(support)
    await user.type(support, "help@example.com")
    expect(save).toBeEnabled()

    await user.click(save)
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        supportEmail: "help@example.com",
        salesEmail: "sales@example.com",
        enabled: true,
      })
    )
    expect(screen.getByText("Saved")).toBeInTheDocument()
    expect(save).toBeDisabled()
  })

  it("adds and removes search domains after enabling the feature", async () => {
    const user = userEvent.setup()
    const onAddDomain = vi.fn()

    render(<AssistantConfigScreen onAddDomain={onAddDomain} />)

    const searchSwitch = screen.getByRole("switch", { name: /Search Domains/ })
    const domainInput = screen.getByLabelText("Domain")
    expect(domainInput).toBeDisabled()

    await user.click(searchSwitch)
    expect(searchSwitch).toHaveAttribute("aria-checked", "true")
    expect(domainInput).toBeEnabled()

    const addButton = screen.getByRole("button", { name: "Add domain" })
    expect(addButton).toBeDisabled()
    await user.type(domainInput, "docs.example.com")
    await user.click(addButton)

    expect(onAddDomain).toHaveBeenCalledWith("docs.example.com")
    const list = screen.getByRole("list", { name: "Search domains" })
    expect(within(list).getByText("docs.example.com")).toBeInTheDocument()

    await user.click(
      within(list).getByRole("button", { name: "Remove docs.example.com" })
    )
    expect(
      screen.queryByRole("list", { name: "Search domains" })
    ).not.toBeInTheDocument()
  })

  it("switches bot protection and manages up to three starter questions", async () => {
    const user = userEvent.setup()
    const onAddStarterQuestion = vi.fn()

    render(<AssistantConfigScreen onAddStarterQuestion={onAddStarterQuestion} />)

    expect(screen.getByRole("button", { name: "Invisible" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
    await user.click(screen.getByRole("button", { name: "CAPTCHA" }))
    expect(screen.getByRole("button", { name: "CAPTCHA" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )

    const questionInput = screen.getByLabelText("Starter question")
    const addButton = screen.getByRole("button", { name: "Add question" })
    expect(addButton).toBeDisabled()

    for (const question of ["First question", "Second question", "Third question"]) {
      await user.clear(questionInput)
      await user.type(questionInput, question)
      await user.click(addButton)
    }

    expect(onAddStarterQuestion).toHaveBeenCalledTimes(3)
    expect(screen.getByText("3/3")).toBeInTheDocument()
    expect(questionInput).toBeDisabled()
    expect(addButton).toBeDisabled()

    const list = screen.getByRole("list", { name: "Starter questions" })
    expect(within(list).getByText("Third question")).toBeInTheDocument()
    await user.click(
      within(list).getByRole("button", { name: "Remove First question" })
    )
    expect(screen.getByText("2/3")).toBeInTheDocument()
    expect(questionInput).toBeEnabled()
  })
})
