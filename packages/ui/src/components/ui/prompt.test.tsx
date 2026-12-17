import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { Prompt } from "./prompt"

const writeText = vi.fn()
const promptText = "Summarize this page\nand list three action items."

beforeEach(() => {
  writeText.mockReset()
  writeText.mockResolvedValue(undefined)
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  })
})

describe("Prompt", () => {
  it("renders title, description, clamped prompt text, and actions", () => {
    render(
      <Prompt
        title="Summarize page"
        description="Works with any model"
        prompt={promptText}
        actions={<button type="button">Edit</button>}
      />
    )

    expect(screen.getByRole("heading", { name: "Summarize page" })).toBeInTheDocument()
    expect(screen.getByText("Works with any model")).toBeInTheDocument()
    expect(screen.getByText(/Summarize this page/)).toHaveClass("line-clamp-4")
    expect(screen.getByRole("button", { name: "Edit" })).toBeInTheDocument()
  })

  it("copies the prompt and shows the copied state", async () => {
    const onCopy = vi.fn()
    render(<Prompt title="Summarize" prompt={promptText} onCopy={onCopy} />)

    fireEvent.click(screen.getByRole("button", { name: "Copy prompt" }))

    expect(writeText).toHaveBeenCalledWith(promptText)
    expect(
      await screen.findByRole("button", { name: "Copied" })
    ).toBeInTheDocument()
    expect(onCopy).toHaveBeenCalledWith(promptText)
  })

  it("reports a copy failure", async () => {
    writeText.mockRejectedValueOnce(new Error("denied"))
    const originalExecCommand = document.execCommand
    Object.defineProperty(document, "execCommand", {
      value: undefined,
      configurable: true,
    })
    render(<Prompt title="Summarize" prompt={promptText} />)

    fireEvent.click(screen.getByRole("button", { name: "Copy prompt" }))
    expect(
      await screen.findByRole("button", { name: "Copy failed" })
    ).toBeInTheDocument()
    Object.defineProperty(document, "execCommand", {
      value: originalExecCommand,
      configurable: true,
    })
  })

  it("links to Claude, ChatGPT, and Cursor with the encoded prompt", () => {
    render(<Prompt title="Summarize" prompt={promptText} />)
    const encoded = encodeURIComponent(promptText)

    const claude = screen.getByRole("link", { name: "Open in Claude" })
    expect(claude).toHaveAttribute("href", `https://claude.ai/new?q=${encoded}`)
    expect(claude).toHaveAttribute("target", "_blank")
    expect(claude).toHaveAttribute("rel", "noopener noreferrer")

    const chatgpt = screen.getByRole("link", { name: "Open in ChatGPT" })
    expect(chatgpt).toHaveAttribute("href", `https://chatgpt.com/?q=${encoded}`)

    const cursor = screen.getByRole("link", { name: "Open in Cursor" })
    expect(cursor).toHaveAttribute(
      "href",
      `cursor://anysphere.cursor-deeplink/prompt?text=${encoded}`
    )
  })

  it("limits open targets to the provided list", async () => {
    const user = userEvent.setup()
    render(
      <Prompt title="Summarize" prompt="Just one" targets={["chatgpt"]} />
    )

    expect(
      screen.getByRole("link", { name: "Open in ChatGPT" })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("link", { name: "Open in Claude" })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole("link", { name: "Open in Cursor" })
    ).not.toBeInTheDocument()
    await waitFor(() =>
      expect(screen.getByRole("article")).toBeInTheDocument()
    )
  })
})
