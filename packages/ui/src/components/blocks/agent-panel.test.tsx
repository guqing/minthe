import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { AgentPanel } from "./agent-panel"

const messages = [
  { id: "1", role: "assistant" as const, content: "What should we draft?" },
  { id: "2", role: "user" as const, content: "A quickstart page." },
]

describe("AgentPanel", () => {
  it("renders the header, messages, and empty state", async () => {
    const user = userEvent.setup()
    const onNewChat = vi.fn()
    const onClose = vi.fn()
    const { rerender } = render(
      <AgentPanel onNewChat={onNewChat} onClose={onClose} />
    )

    expect(
      screen.getByRole("heading", { name: "Agent" })
    ).toBeInTheDocument()
    expect(screen.getByText("Start a conversation")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "New chat" }))
    expect(onNewChat).toHaveBeenCalledTimes(1)
    await user.click(screen.getByRole("button", { name: "Close agent" }))
    expect(onClose).toHaveBeenCalledTimes(1)

    rerender(<AgentPanel messages={messages} />)
    expect(screen.getByText("A quickstart page.")).toBeInTheDocument()
    expect(
      document.querySelectorAll('[data-slot="agent-message"]')
    ).toHaveLength(2)
  })

  it("handles attach and submit state", async () => {
    const user = userEvent.setup()
    const onAttach = vi.fn()
    const onSend = vi.fn()
    render(<AgentPanel onAttach={onAttach} onSend={onSend} />)

    const input = screen.getByRole("textbox", { name: "Ask the agent..." })
    expect(input.className).toContain("focus-visible:shadow-focus-ring")
    expect(input.className).not.toContain("focus-visible:shadow-none")
    const submit = screen.getByRole("button", { name: "Send message" })
    expect(submit).toBeDisabled()

    await user.click(screen.getByRole("button", { name: "Attach file" }))
    expect(onAttach).toHaveBeenCalledTimes(1)

    await user.type(input, "  Draft an intro  ")
    expect(submit).toBeEnabled()
    await user.click(submit)
    expect(onSend).toHaveBeenCalledWith("Draft an intro")
    expect(input).toHaveValue("")
    expect(submit).toBeDisabled()
  })

  it("submits with Enter and locks the prompt while pending", async () => {
    const user = userEvent.setup()
    const onSend = vi.fn()
    const { rerender } = render(<AgentPanel onSend={onSend} />)

    const input = screen.getByRole("textbox", { name: "Ask the agent..." })
    await user.type(input, "Rewrite the intro{Enter}")
    expect(onSend).toHaveBeenCalledWith("Rewrite the intro")

    rerender(<AgentPanel pending />)
    expect(
      screen.getByRole("status", { name: "Agent is thinking" })
    ).toBeInTheDocument()
    expect(screen.getByRole("textbox", { name: "Ask the agent..." })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Send message" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Attach file" })).toBeDisabled()
  })
})
