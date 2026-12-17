import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Rail } from "./rail"

describe("Rail", () => {
  it("renders a 56px rail with an active nav item", () => {
    render(<Rail activeId="write" />)

    const rail = document.querySelector('[data-slot="rail"]')
    expect(rail).toBeInTheDocument()
    expect(rail?.className).toContain("w-14")
    expect(rail?.className).toContain("bg-rail")

    const writing = screen.getByRole("button", { name: "Writing" })
    expect(writing).toHaveAttribute("aria-current", "page")
    expect(screen.getByRole("button", { name: "Home" })).not.toHaveAttribute(
      "aria-current"
    )
  })

  it("calls onSearch and onSelect", async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()
    const onSelect = vi.fn()
    render(<Rail activeId="home" onSearch={onSearch} onSelect={onSelect} />)

    await user.click(screen.getByRole("button", { name: "Search" }))
    expect(onSearch).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole("button", { name: "Writing" }))
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: "write" })
    )
  })

  it("opens the project menu and selects a project", async () => {
    const user = userEvent.setup()
    const onProjectSelect = vi.fn()
    render(
      <Rail
        projects={[
          { id: "docs", name: "Docs" },
          { id: "blog", name: "Blog" },
        ]}
        onProjectSelect={onProjectSelect}
      />
    )

    await user.click(screen.getByRole("button", { name: "Project menu" }))
    expect(await screen.findByRole("menu")).toBeInTheDocument()
    const docs = await screen.findByRole("menuitemradio", { name: /Docs/ })
    expect(docs).toBeInTheDocument()
    await user.click(
      screen.getByRole("menuitemradio", { name: /Blog/ })
    )
    expect(onProjectSelect).toHaveBeenCalledWith("blog")
  })

  it("switches the selected radio item in uncontrolled project state", async () => {
    const user = userEvent.setup()
    render(
      <Rail
        projects={[
          { id: "docs", name: "Docs" },
          { id: "blog", name: "Blog" },
        ]}
      />
    )

    const trigger = screen.getByRole("button", { name: "Project menu" })
    await user.click(trigger)
    const docs = await screen.findByRole("menuitemradio", { name: /Docs/ })
    const blog = screen.getByRole("menuitemradio", { name: /Blog/ })
    expect(docs).toHaveAttribute("aria-checked", "true")
    expect(blog).toHaveAttribute("aria-checked", "false")

    await user.click(blog)
    expect(blog).toHaveAttribute("aria-checked", "true")
    expect(docs).toHaveAttribute("aria-checked", "false")

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )

    await user.click(trigger)
    const docsAfter = await screen.findByRole("menuitemradio", {
      name: /Docs/,
    })
    const blogAfter = screen.getByRole("menuitemradio", { name: /Blog/ })
    expect(blogAfter).toHaveAttribute("aria-checked", "true")
    expect(docsAfter).toHaveAttribute("aria-checked", "false")
  })

  it("renders icons and marks in nav and menu triggers", () => {
    render(
      <Rail
        activeId="home"
        projects={[
          {
            id: "docs",
            name: "Docs",
            mark: <span data-testid="project-mark">M</span>,
          },
        ]}
      />
    )

    expect(
      screen.getByRole("button", { name: "Writing" }).querySelector("svg")
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Search" }).querySelector("svg")
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Help" }).querySelector("svg")
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Profile" }).querySelector("svg")
    ).toBeNull()
    const projectTrigger = screen.getByRole("button", {
      name: "Project menu",
    })
    expect(
      within(projectTrigger).getByTestId("project-mark")
    ).toBeInTheDocument()
    const profileTrigger = screen.getByRole("button", { name: "Profile" })
    expect(
      within(profileTrigger).getByTestId("project-mark")
    ).toBeInTheDocument()
  })

  it("opens the help menu and runs an action", async () => {
    const user = userEvent.setup()
    const onShortcuts = vi.fn()
    render(<Rail onShortcuts={onShortcuts} />)

    await user.click(screen.getByRole("button", { name: "Help" }))
    const shortcuts = await screen.findByRole("menuitem", {
      name: /Keyboard shortcuts/,
    })
    await user.click(shortcuts)
    expect(onShortcuts).toHaveBeenCalledTimes(1)
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  })

  it("switches theme from the profile menu", async () => {
    const user = userEvent.setup()
    const onThemeChange = vi.fn()
    render(<Rail defaultTheme="light" onThemeChange={onThemeChange} />)

    await user.click(screen.getByRole("button", { name: "Profile" }))
    expect(await screen.findByRole("menu")).toBeInTheDocument()
    await user.click(screen.getByRole("menuitemradio", { name: "Dark" }))
    expect(onThemeChange).toHaveBeenCalledWith("dark")
  })
})
