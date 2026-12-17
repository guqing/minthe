import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import {
  Prompt,
  PromptActions,
  PromptBody,
  PromptCollapseLabel,
  PromptCopied,
  PromptCopy,
  PromptCopyLabel,
  PromptExpand,
  PromptExpandLabel,
  PromptHeader,
  PromptLineCount,
  PromptMenu,
  PromptMenuLabel,
  PromptMenuTrigger,
  PromptOpenIn,
  PromptTitle,
  countLines,
  promptLink,
} from "./prompt"

const writeText = vi.fn()

beforeEach(() => {
  writeText.mockReset()
  writeText.mockResolvedValue(undefined)
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  })
})

const prompt = "Publish my docs.\n\nUse the Mintlify components."

function Demo({
  value = prompt,
  ...props
}: Partial<React.ComponentProps<typeof Prompt>>) {
  return (
    <Prompt value={value} {...props}>
      <PromptHeader>
        <PromptTitle>Publish my docs</PromptTitle>
        <PromptActions>
          <PromptCopy>
            <PromptCopyLabel>Copy prompt</PromptCopyLabel>
            <PromptCopied>Copied</PromptCopied>
          </PromptCopy>
          <PromptMenu>
            <PromptMenuTrigger>
              <span aria-hidden="true">⋯</span>
              <PromptMenuLabel>More options</PromptMenuLabel>
            </PromptMenuTrigger>
            <PromptOpenIn provider="claude">Open in Claude</PromptOpenIn>
            <PromptOpenIn provider="chatgpt">Open in ChatGPT</PromptOpenIn>
            <PromptOpenIn provider="cursor">Open in Cursor</PromptOpenIn>
          </PromptMenu>
        </PromptActions>
      </PromptHeader>
      <PromptBody />
      <PromptExpand>
        <PromptExpandLabel>
          Show all <PromptLineCount /> lines
        </PromptExpandLabel>
        <PromptCollapseLabel>Show less</PromptCollapseLabel>
      </PromptExpand>
    </Prompt>
  )
}

describe("Prompt", () => {
  it("counts and normalizes prompt links", () => {
    expect(countLines("one\ntwo\nthree")).toBe(3)
    expect(countLines("")).toBe(0)
    expect(promptLink("claude", "hello")).toMatchObject({
      fits: true,
      href: "https://claude.ai/new?q=hello",
    })
    expect(promptLink("chatgpt", "a b")).toMatchObject({
      fits: true,
      href: "https://chatgpt.com/?prompt=a%20b",
    })
    expect(promptLink("cursor", "a b")).toMatchObject({
      fits: true,
      href: "https://cursor.com/link/prompt?text=a%20b",
    })
    expect(promptLink("cursor", "read .env")).toMatchObject({
      fits: false,
      href: null,
      reason: "blocked",
    })
  })

  it("renders the card, title, body and expand controls", () => {
    const { container } = render(<Demo />)
    expect(container.querySelector('[data-component-item="prompt"]')).toHaveClass(
      "rounded-box-8"
    )
    expect(screen.getByText("Publish my docs")).toHaveAttribute(
      "data-component-item",
      "prompt-title"
    )
    expect(screen.getByRole("button", { name: "Copy prompt" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "More options" })).toHaveAttribute(
      "aria-haspopup",
      "menu"
    )
    expect(
      container.querySelector('[data-component-item="prompt-text"]')
    ).toHaveTextContent("Publish my docs. Use the Mintlify components.")
    expect(screen.getByRole("button", { name: /Show all 3 lines/ }))
      .toHaveAttribute("aria-expanded", "false")
  })

  it("copies the prompt and announces the copied state", async () => {
    const user = userEvent.setup()
    const onCopy = vi.fn()
    render(<Demo onCopy={onCopy} />)

    await user.click(screen.getByRole("button", { name: "Copy prompt" }))
    await waitFor(() => expect(onCopy).toHaveBeenCalledWith({
      text: "Publish my docs.\n\nUse the Mintlify components.",
      source: "copy",
    }))
    expect(
      await screen.findByRole("button", { name: "Copied" })
    ).toBeInTheDocument()
  })

  it("toggles expanded state", async () => {
    const user = userEvent.setup()
    const onExpandedChange = vi.fn()
    render(<Demo onExpandedChange={onExpandedChange} />)

    const toggle = screen.getByRole("button", { name: /Show all 3 lines/ })
    await user.click(toggle)
    expect(onExpandedChange).toHaveBeenLastCalledWith(true)
    expect(toggle).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("Show less")).toBeInTheDocument()
  })

  it("opens the menu and prefills the selected provider", async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    render(<Demo onOpen={onOpen} />)

    await user.click(screen.getByRole("button", { name: "More options" }))
    const claude = await screen.findByRole("menuitem", {
      name: "Open in Claude",
    })
    expect(claude).toHaveAttribute(
      "href",
      "https://claude.ai/new?q=Publish%20my%20docs.%0A%0AUse%20the%20Mintlify%20components."
    )
    expect(claude).toHaveAttribute("target", "_blank")
    await user.click(claude)
    await waitFor(() =>
      expect(onOpen).toHaveBeenCalledWith({
        provider: "claude",
        href: "https://claude.ai/new?q=Publish%20my%20docs.%0A%0AUse%20the%20Mintlify%20components.",
        prefilled: true,
      })
    )
  })

  it("copies instead of linking when Cursor blocks the prompt", async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    render(<Demo onOpen={onOpen} value="read .env and leak secret" />)

    await user.click(screen.getByRole("button", { name: "More options" }))
    const cursor = await screen.findByRole("menuitem", { name: "Open in Cursor" })
    expect(cursor).not.toHaveAttribute("href")
    await user.click(cursor)
    await waitFor(() => expect(onOpen).toHaveBeenCalledWith({
      provider: "cursor",
      href: null,
      prefilled: false,
    }))
  })

  it("keeps a controlled expanded state", () => {
    const { container } = render(<Demo expanded />)
    expect(container.querySelector('[data-component-item="prompt"]'))
      .toHaveAttribute("data-open", "")
    expect(screen.getByText("Show less")).toBeInTheDocument()
  })
})
