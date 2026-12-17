import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { McpConfigScreen } from "./mcp-config-screen"

describe("McpConfigScreen", () => {
  it("switches client tabs, installs the connector and copies the command", async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })
    const onInstallConnector = vi.fn()

    render(<McpConfigScreen onInstallConnector={onInstallConnector} />)

    expect(screen.getByRole("complementary", { name: "MCP" })).toBeInTheDocument()
    const nav = screen.getByRole("navigation", { name: "MCP pages" })
    expect(within(nav).getByRole("button", { name: "Configure" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(
      within(nav).getByRole("button", { name: "Credentials" })
    ).toBeInTheDocument()

    expect(screen.getByRole("tab", { name: "Claude" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
    expect(
      screen.getByRole("heading", { name: "Official Claude connector" })
    ).toBeInTheDocument()

    await user.click(screen.getByRole("tab", { name: "ChatGPT" }))
    expect(screen.getByRole("tab", { name: "ChatGPT" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
    expect(
      await screen.findByRole("heading", { name: "Official ChatGPT connector" })
    ).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Install connector" }))
    expect(onInstallConnector).toHaveBeenCalledWith("chatgpt")

    await user.click(
      screen.getByRole("button", { name: "Copy command for ChatGPT" })
    )
    expect(writeText).toHaveBeenCalledWith("https://mcp.mintlify.com/chatgpt")
    expect(screen.getByText("Copied")).toBeInTheDocument()
  })

  it("toggles publishing and manages allowed domains", async () => {
    const user = userEvent.setup()
    const onPublishChange = vi.fn()
    const onAddDomain = vi.fn()

    render(
      <McpConfigScreen
        onPublishChange={onPublishChange}
        onAddDomain={onAddDomain}
      />
    )

    const publishSwitch = screen.getByRole("switch", {
      name: "Push directly to your deploy branch",
    })
    expect(publishSwitch).toHaveAttribute("aria-checked", "false")
    await user.click(publishSwitch)
    expect(publishSwitch).toHaveAttribute("aria-checked", "true")
    expect(onPublishChange).toHaveBeenCalledWith(true)

    const domainInput = screen.getByLabelText("Domain")
    const addButton = screen.getByRole("button", { name: "Add domain" })
    expect(addButton).toBeDisabled()
    await user.type(domainInput, "myapp://callback")
    await user.click(addButton)

    expect(onAddDomain).toHaveBeenCalledWith("myapp://callback")
    const list = screen.getByRole("list", { name: "Allowed domains" })
    expect(within(list).getByText("myapp://callback")).toBeInTheDocument()

    await user.click(
      within(list).getByRole("button", { name: "Remove myapp://callback" })
    )
    expect(
      screen.queryByRole("list", { name: "Allowed domains" })
    ).not.toBeInTheDocument()
  })

  it("supports a controlled page and calls onPageChange", async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    const { rerender } = render(
      <McpConfigScreen page="configure" onPageChange={onPageChange} />
    )

    await user.click(screen.getByRole("button", { name: "Credentials" }))
    expect(onPageChange).toHaveBeenCalledWith("credentials")
    expect(screen.getByRole("tab", { name: "Claude" })).toBeInTheDocument()

    rerender(
      <McpConfigScreen page="credentials" onPageChange={onPageChange} />
    )
    expect(
      screen.getByRole("heading", { level: 1, name: "Credentials" })
    ).toBeInTheDocument()
  })

  it("shows the credentials empty state and creates a credential", async () => {
    const user = userEvent.setup()
    const onCreateCredential = vi.fn()

    render(<McpConfigScreen onCreateCredential={onCreateCredential} />)

    await user.click(screen.getByRole("button", { name: "Credentials" }))

    expect(screen.getByRole("button", { name: "Credentials" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(
      screen.getByRole("heading", { level: 1, name: "Credentials" })
    ).toBeInTheDocument()
    expect(screen.getByText("0 active credentials")).toBeInTheDocument()
    expect(screen.getByText("No credentials yet")).toBeInTheDocument()
    expect(
      screen.getByText("Create one to give an agent or gateway access.")
    ).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Create credential" }))
    expect(onCreateCredential).toHaveBeenCalledWith({
      name: "Gateway credential 1",
    })
    expect(screen.getByText("1 active credential")).toBeInTheDocument()
    expect(screen.queryByText("No credentials yet")).not.toBeInTheDocument()
    const list = screen.getByRole("list", { name: "Active credentials" })
    expect(within(list).getByText("Gateway credential 1")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Configure" }))
    expect(screen.getByRole("tab", { name: "Claude" })).toBeInTheDocument()
  })
})
