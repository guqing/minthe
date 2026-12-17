import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { CodeBlock } from "./code-block"

const writeText = vi.fn()

beforeEach(() => {
  writeText.mockReset()
  writeText.mockResolvedValue(undefined)
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  })
})

describe("CodeBlock", () => {
  it("renders a plain pre fallback with title and language label", () => {
    render(
      <CodeBlock
        code={"const answer = 42\nconsole.log(answer)"}
        language="tsx"
        title="example.tsx"
        highlight={false}
      />
    )

    expect(screen.getByText("example.tsx")).toBeInTheDocument()
    const pre = screen.getByText("const answer = 42", { exact: false })
    expect(pre.closest("pre")).toHaveAttribute("data-slot", "code-block-pre")
    expect(screen.getByRole("button", { name: "Copy code" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Wrap lines" })).toBeInTheDocument()
  })

  it("copies the code and announces the copied state", async () => {
    const onCopy = vi.fn()
    render(
      <CodeBlock
        code="echo hello"
        language="bash"
        highlight={false}
        onCopy={onCopy}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))

    expect(writeText).toHaveBeenCalledWith("echo hello")
    expect(
      await screen.findByRole("button", { name: "Copied" })
    ).toBeInTheDocument()
    expect(onCopy).toHaveBeenCalledWith("echo hello")
  })

  it("keeps the plain pre and reports failure when copying fails", async () => {
    writeText.mockRejectedValueOnce(new Error("denied"))
    const originalExecCommand = document.execCommand
    Object.defineProperty(document, "execCommand", {
      value: undefined,
      configurable: true,
    })
    render(<CodeBlock code="echo nope" highlight={false} />)

    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))

    expect(
      await screen.findByRole("button", { name: "Copy failed" })
    ).toBeInTheDocument()
    expect(screen.getByText("echo nope")).toBeInTheDocument()
    Object.defineProperty(document, "execCommand", {
      value: originalExecCommand,
      configurable: true,
    })
  })

  it("toggles wrapping", async () => {
    const user = userEvent.setup()
    const onWrapChange = vi.fn()
    const { container } = render(
      <CodeBlock
        code="const a = 1"
        language="ts"
        highlight={false}
        onWrapChange={onWrapChange}
      />
    )

    const wrap = screen.getByRole("button", { name: "Wrap lines" })
    expect(wrap).toHaveAttribute("aria-pressed", "false")
    await user.click(wrap)
    expect(wrap).toHaveAttribute("aria-pressed", "true")
    expect(onWrapChange).toHaveBeenCalledWith(true)
    expect(
      container.querySelector('[data-slot="code-block-scroll"]')
    ).toHaveAttribute("data-wrap", "")
  })

  it("marks requested lines in the fallback", () => {
    const { container } = render(
      <CodeBlock
        code={"line one\nline two\nline three"}
        language="text"
        lineMarks={[2]}
        highlight={false}
      />
    )

    const marked = container.querySelector(
      '[data-slot="code-block-line"][data-marked]'
    )
    expect(marked).toHaveAttribute("data-line", "2")
    expect(marked).toHaveTextContent("line two")
  })

  it("collapses long code and expands on demand", async () => {
    const user = userEvent.setup()
    const code = Array.from({ length: 12 }, (_, index) => `line ${index + 1}`).join(
      "\n"
    )
    const { container } = render(
      <CodeBlock
        code={code}
        language="text"
        collapsible
        defaultCollapsed
        maxLines={4}
        highlight={false}
      />
    )

    expect(
      container.querySelector('[data-slot="code-block-body"]')
    ).toHaveAttribute("data-collapsed", "")
    const toggle = screen.getByRole("button", { name: "Show all 12 lines" })
    expect(toggle).toHaveAttribute("aria-expanded", "false")

    await user.click(toggle)
    expect(
      container.querySelector('[data-slot="code-block-body"]')
    ).not.toHaveAttribute("data-collapsed")
    expect(
      screen.getByRole("button", { name: "Collapse" })
    ).toHaveAttribute("aria-expanded", "true")
  })

  it("switches tabs and copies the active tab code", async () => {
    const onValueChange = vi.fn()
    render(
      <CodeBlock
        highlight={false}
        onValueChange={onValueChange}
        tabs={[
          { id: "app", label: "app.tsx", code: "export default 1", language: "tsx" },
          { id: "css", label: "styles.css", code: "body { color: red }", language: "css" },
        ]}
      />
    )

    expect(screen.getByText("export default 1")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("tab", { name: "styles.css" }))

    expect(onValueChange).toHaveBeenCalledWith("css")
    expect(await screen.findByText("body { color: red }")).toBeInTheDocument()
    expect(
      screen.queryByText("export default 1")
    ).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    expect(writeText).toHaveBeenCalledWith("body { color: red }")
  })

  it("changes language through the language select", async () => {
    const user = userEvent.setup()
    const onLanguageChange = vi.fn()
    render(
      <CodeBlock
        code="const a = 1"
        language="tsx"
        languages={["tsx", "bash"]}
        highlight={false}
        onLanguageChange={onLanguageChange}
      />
    )

    const select = screen.getByRole("combobox", { name: "Language" })
    expect(select).toHaveValue("tsx")
    await user.selectOptions(select, "bash")
    expect(select).toHaveValue("bash")
    expect(onLanguageChange).toHaveBeenCalledWith("bash")
  })

  it("falls back to plain pre for unsupported languages", async () => {
    render(
      <CodeBlock code="plain text" language="not-a-language" />
    )
    expect(
      screen
        .getByText("plain text")
        .closest('[data-slot="code-block-pre"]')
    ).toBeInTheDocument()
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="code-block-highlighted"]')
      ).not.toBeInTheDocument()
    )
  })

  it("returns to the plain pre when highlight switches off", async () => {
    const { container, rerender } = render(
      <CodeBlock code={"const a = 1"} language="tsx" />
    )

    await waitFor(
      () =>
        expect(
          container.querySelector('[data-slot="code-block-highlighted"]')
        ).toBeInTheDocument(),
      { timeout: 10000 }
    )

    rerender(
      <CodeBlock code={"const a = 1"} language="tsx" highlight={false} />
    )
    expect(
      container.querySelector('[data-slot="code-block-highlighted"]')
    ).not.toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="code-block-pre"]')
    ).toBeInTheDocument()
  })

  it("preserves Tabs data-slot attributes in tabbed layouts", async () => {
    const { container } = render(
      <CodeBlock
        highlight={false}
        tabs={[
          { id: "a", label: "A", code: "one" },
          { id: "b", label: "B", code: "two" },
        ]}
      />
    )
    expect(
      container.querySelector('[data-component="code-block-tabs"]')
    ).toHaveAttribute("data-slot", "tabs-list")
    expect(
      container.querySelector('[data-component="code-block-tab"]')
    ).toHaveAttribute("data-slot", "tabs-trigger")
    expect(
      container.querySelector('[data-component="code-block-panel"]')
    ).toHaveAttribute("data-slot", "tabs-content")
  })

  it("highlights code with shiki and keeps line marks", async () => {
    const { container } = render(
      <CodeBlock
        code={"const answer = 42\nexport default answer"}
        language="tsx"
        lineMarks={[2]}
      />
    )

    await waitFor(
      () =>
        expect(
          container.querySelector('[data-slot="code-block-highlighted"]')
        ).toBeInTheDocument(),
      { timeout: 10000 }
    )
    expect(
      container.querySelector(".minthe-code-line-marked")
    ).toHaveTextContent("export default answer")
    expect(
      container.querySelector(".shiki")
    ).toBeInTheDocument()
  })
})
