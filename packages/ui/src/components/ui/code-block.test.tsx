import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import {
  CodeBlock,
  CodeBlockAction,
  CodeBlockActions,
  CodeBlockCode,
  CodeBlockCollapseLabel,
  CodeBlockContent,
  CodeBlockCopy,
  CodeBlockExpand,
  CodeBlockExpandLabel,
  CodeBlockHeader,
  CodeBlockLanguageSelect,
  CodeBlockLineCount,
  CodeBlockPanel,
  CodeBlockScript,
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTitle,
  CodeBlockWrap,
} from "./code-block"

const writeText = vi.fn()

beforeEach(() => {
  writeText.mockReset()
  writeText.mockResolvedValue(undefined)
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  })
})

function TabbedDemo() {
  return (
    <CodeBlock defaultValue="app">
      <CodeBlockHeader>
        <CodeBlockTitle>publish.tsx</CodeBlockTitle>
        <CodeBlockTabs aria-label="Language">
          <CodeBlockTab value="app">app.tsx</CodeBlockTab>
          <CodeBlockTab value="css">styles.css</CodeBlockTab>
        </CodeBlockTabs>
        <CodeBlockActions>
          <CodeBlockWrap />
          <CodeBlockCopy />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>
        <CodeBlockPanel value="app">
          <CodeBlockCode code="export default 1" language="tsx" />
        </CodeBlockPanel>
        <CodeBlockPanel value="css">
          <CodeBlockCode code="body { color: red }" language="css" />
        </CodeBlockPanel>
      </CodeBlockContent>
    </CodeBlock>
  )
}

describe("CodeBlock", () => {
  it("renders the tray, header, active panel and actions", () => {
    const { container } = render(<TabbedDemo />)

    expect(container.querySelector('[data-component-item="code-block"]'))
      .toHaveAttribute("data-layout", "default")
    expect(screen.getByText("publish.tsx")).toHaveAttribute(
      "data-component-item",
      "code-block-title"
    )
    expect(screen.getByRole("tablist", { name: "Language" })).toBeInTheDocument()
    expect(screen.getByRole("tab", { name: "app.tsx" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
    expect(screen.getByRole("tab", { name: "styles.css" })).toHaveAttribute(
      "aria-selected",
      "false"
    )
    expect(screen.getByText("export default 1")).toBeInTheDocument()
    expect(screen.queryByText("body { color: red }")).not.toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Copy code" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Wrap lines" })).toHaveAttribute(
      "aria-pressed",
      "false"
    )
  })

  it("switches tabs and copies only the active code", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const onCopy = vi.fn()
    const { container } = render(
      <CodeBlock
        defaultValue="app"
        onValueChange={onValueChange}
      >
        <CodeBlockHeader>
          <CodeBlockTabs>
            <CodeBlockTab value="app">app.tsx</CodeBlockTab>
            <CodeBlockTab value="css">styles.css</CodeBlockTab>
          </CodeBlockTabs>
          <CodeBlockCopy onCopy={onCopy} />
        </CodeBlockHeader>
        <CodeBlockContent>
          <CodeBlockPanel value="app">
            <CodeBlockCode code="export default 1" language="tsx" />
          </CodeBlockPanel>
          <CodeBlockPanel value="css">
            <CodeBlockCode code="body { color: red }" language="css" />
          </CodeBlockPanel>
        </CodeBlockContent>
      </CodeBlock>
    )

    await user.click(screen.getByRole("tab", { name: "styles.css" }))
    expect(onValueChange).toHaveBeenLastCalledWith("css")
    expect(container.textContent).toContain("body { color: red }")
    expect(container.textContent).not.toContain("export default 1")

    await user.click(screen.getByRole("button", { name: "Copy code" }))
    await waitFor(() => expect(onCopy).toHaveBeenCalledWith({
      text: "body { color: red }",
    }))
    // The accessible name stays stable; the live region announces the copy.
    expect(screen.getByRole("button", { name: "Copy code" })).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.getByText("Copied")).toHaveAttribute("aria-live", "polite")
    )
  })

  it("uses the panel matching defaultValue even when it is not first", () => {
    render(
      <CodeBlock defaultValue="second">
        <CodeBlockContent>
          <CodeBlockPanel value="first">
            <CodeBlockCode code="first code" />
          </CodeBlockPanel>
          <CodeBlockPanel value="second">
            <CodeBlockCode code="second code" />
          </CodeBlockPanel>
        </CodeBlockContent>
      </CodeBlock>
    )
    expect(screen.queryByText("first code")).not.toBeInTheDocument()
    expect(screen.getByText("second code")).toBeInTheDocument()
  })

  it("toggles wrapping and expansion", async () => {
    const user = userEvent.setup()
    const onWrappedChange = vi.fn()
    const onExpandedChange = vi.fn()
    const { container } = render(
      <CodeBlock
        collapsedLines={2}
        defaultExpanded={false}
        expandable
        onExpandedChange={onExpandedChange}
        onWrappedChange={onWrappedChange}
      >
        <CodeBlockContent>
          <CodeBlockCode
            code={"one\ntwo\nthree\nfour\nfive"}
            language="text"
          />
        </CodeBlockContent>
        <CodeBlockExpand>
          <CodeBlockExpandLabel>
            Show all <CodeBlockLineCount /> lines
          </CodeBlockExpandLabel>
          <CodeBlockCollapseLabel>Show less</CodeBlockCollapseLabel>
        </CodeBlockExpand>
        <CodeBlockActions>
          <CodeBlockWrap />
        </CodeBlockActions>
      </CodeBlock>
    )
    const root = container.querySelector('[data-component-item="code-block"]')
    const wrap = screen.getByRole("button", { name: "Wrap lines" })
    await user.click(wrap)
    expect(onWrappedChange).toHaveBeenLastCalledWith(true)
    expect(wrap).toHaveAttribute("aria-pressed", "true")
    expect(root).toHaveAttribute("data-wrapped", "")

    const expand = screen.getByRole("button", { name: "Show all 5 lines" })
    expect(expand).toHaveAttribute("aria-expanded", "false")
    await user.click(expand)
    expect(onExpandedChange).toHaveBeenLastCalledWith(true)
    expect(expand).toHaveAttribute("aria-expanded", "true")
    expect(root).toHaveAttribute("data-open", "")
    expect(screen.getByText("Show less")).toBeInTheDocument()
  })

  it("marks added, removed, highlighted and focused lines", () => {
    const { container } = render(
      <CodeBlock>
        <CodeBlockContent>
          <CodeBlockCode
            code={"added\nremoved\nhighlighted\nfocused"}
            language="text"
            lines={{ add: [1], remove: [2], highlight: [3], focus: [4] }}
          />
        </CodeBlockContent>
      </CodeBlock>
    )
    const lines = container.querySelectorAll(".cb-l")
    expect(lines[0]).toHaveClass("add")
    expect(lines[1]).toHaveClass("rm")
    expect(lines[2]).toHaveClass("hl")
    expect(lines[0]).toHaveTextContent("added")
    expect(lines[1]).toHaveTextContent("removed")
    const gutter = container.querySelector('[data-component-item="code-block-gutter"]')
    expect(gutter).toHaveTextContent("+")
    expect(gutter).toHaveTextContent("-")
  })

  it("applies notation markers and supports the language select", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <CodeBlock defaultValue="tsx" onValueChange={onValueChange}>
        <CodeBlockHeader>
          <CodeBlockLanguageSelect
            items={[
              { value: "tsx", label: "TSX" },
              { value: "bash", label: "Bash" },
            ]}
          />
        </CodeBlockHeader>
        <CodeBlockContent>
          <CodeBlockPanel value="tsx">
            <CodeBlockCode
              code={"const a = 1 // [!code ++]\nconst b = 2"}
              language="tsx"
              notation
            />
          </CodeBlockPanel>
          <CodeBlockPanel value="bash">
            <CodeBlockCode code="echo hello" language="bash" />
          </CodeBlockPanel>
        </CodeBlockContent>
      </CodeBlock>
    )
    expect(container.querySelector(".cb-l.add")).toHaveTextContent(
      "const a = 1"
    )
    expect(container.querySelector(".cb-l.add")).not.toHaveTextContent(
      "[!code ++]"
    )

    const select = screen.getByRole("combobox", { name: "Language" })
    await user.selectOptions(select, "bash")
    expect(onValueChange).toHaveBeenLastCalledWith("bash")
    expect(container.textContent).toContain("echo hello")
  })

  it("renders action buttons and the script placeholder", () => {
    const onClick = vi.fn()
    render(
      <CodeBlock>
        <CodeBlockActions>
          <CodeBlockAction label="Open in new tab" onClick={onClick}>
            open
          </CodeBlockAction>
        </CodeBlockActions>
        <CodeBlockScript />
      </CodeBlock>
    )
    fireEvent.click(screen.getByRole("button", { name: "Open in new tab" }))
    expect(onClick).toHaveBeenCalled()
  })
})
