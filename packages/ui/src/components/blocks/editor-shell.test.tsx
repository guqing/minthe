import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { EditorShell } from "./editor-shell"

describe("EditorShell", () => {
  it("renders the workspace shell with rail, sidebar, trial bar, and top bar", async () => {
    const user = userEvent.setup()
    const onAskAgent = vi.fn()
    const onSearch = vi.fn()
    const onPreview = vi.fn()
    const onPublish = vi.fn()
    const onMoreAction = vi.fn()
    render(
      <EditorShell
        defaultTitle="Getting Started"
        body={<p>Page body</p>}
        onAskAgent={onAskAgent}
        onSearch={onSearch}
        onPreview={onPreview}
        onPublish={onPublish}
        onMoreAction={onMoreAction}
      />
    )

    expect(document.querySelector('[data-slot="rail"]')).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="file-tree"]')
    ).toBeInTheDocument()
    expect(
      document.querySelector('[data-slot="trial-bar"]')
    ).toBeInTheDocument()
    const title = screen.getByRole("textbox", { name: "Page title" })
    expect(title).toHaveTextContent("Getting Started")
    expect(title.className).toContain("focus-visible:shadow-focus-ring")
    expect(screen.getByText("Page body")).toBeInTheDocument()
    expect(screen.getByText("Edited 2h ago")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Ask agent" }))
    await user.click(
      within(
        document.querySelector('[data-slot="editor-topbar"]') as HTMLElement
      ).getByRole("button", { name: "Search" })
    )
    await user.click(screen.getByRole("button", { name: "Preview" }))
    await user.click(screen.getByRole("button", { name: "Publish" }))
    expect(onAskAgent).toHaveBeenCalledTimes(1)
    expect(onSearch).toHaveBeenCalledTimes(1)
    expect(onPreview).toHaveBeenCalledTimes(1)
    expect(onPublish).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole("button", { name: "More" }))
    await user.click(
      await screen.findByRole("menuitem", { name: /Page settings/ })
    )
    expect(onMoreAction).toHaveBeenCalledWith("page-settings")
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  })

  it("edits the page title", async () => {
    const user = userEvent.setup()
    const onTitleChange = vi.fn()
    render(
      <EditorShell
        defaultTitle="Getting Started"
        onTitleChange={onTitleChange}
      />
    )

    const title = screen.getByRole("textbox", { name: "Page title" })
    await user.click(title)
    await user.type(title, "!")
    expect(onTitleChange).toHaveBeenCalled()
    expect(title.textContent).toContain("Getting Started")
  })

  it("keeps a controlled title in sync with the prop", async () => {
    const user = userEvent.setup()
    const onTitleChange = vi.fn()
    const { rerender } = render(
      <EditorShell title="Initial title" onTitleChange={onTitleChange} />
    )

    const title = screen.getByRole("textbox", { name: "Page title" })
    await user.click(title)
    await user.type(title, "!")
    expect(onTitleChange).toHaveBeenCalled()
    expect(title.textContent).toBe("Initial title!")

    title.blur()
    rerender(
      <EditorShell title="Updated title" onTitleChange={onTitleChange} />
    )
    expect(title.textContent).toBe("Updated title")
  })

  it("dismisses the trial bar and collapses the sidebar", async () => {
    const user = userEvent.setup()
    render(<EditorShell defaultTitle="Page" />)

    await user.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(
      document.querySelector('[data-slot="trial-bar"]')
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Collapse sidebar" }))
    expect(
      screen.queryByRole("button", { name: "Introduction" })
    ).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Expand sidebar" }))
    expect(
      screen.getByRole("button", { name: "Introduction" })
    ).toBeInTheDocument()
  })
})
