import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { InboxScreen, type InboxItem } from "./inbox-screen"

const ITEMS: InboxItem[] = [
  {
    id: "s1",
    section: "suggestion",
    category: "agent",
    title: "Update the quickstart",
    description: "The agent suggested a newer command.",
    unread: true,
  },
  {
    id: "c1",
    section: "comment",
    category: "mentions",
    title: "Mention in Introduction",
    page: "Introduction",
    time: "2h ago",
    unread: false,
  },
  {
    id: "r1",
    section: "request",
    category: "requests",
    title: "Request access to docs",
    unread: true,
  },
  {
    id: "v1",
    section: "verification",
    category: "needs-verification",
    title: "Page needs verification",
    unread: true,
  },
]

describe("InboxScreen", () => {
  it("renders section navigation, empty state and switches sections", async () => {
    const user = userEvent.setup()
    const onSectionChange = vi.fn()

    render(<InboxScreen onSectionChange={onSectionChange} />)

    expect(screen.getByRole("complementary", { name: "Inbox" })).toBeInTheDocument()
    expect(screen.getByRole("main")).toBeInTheDocument()

    const nav = screen.getByRole("navigation", { name: "Inbox sections" })
    expect(within(nav).getByRole("button", { name: "All" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(screen.getByRole("button", { name: "Unread" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
    expect(
      screen.getByRole("status", { name: "" })
    ).toHaveTextContent("Nothing needs your attention")

    await user.click(within(nav).getByRole("button", { name: "Suggestions" }))

    expect(onSectionChange).toHaveBeenCalledWith("suggestion")
    expect(
      within(nav).getByRole("button", { name: "Suggestions" })
    ).toHaveAttribute("aria-current", "page")
    expect(screen.getByText("No suggestions right now")).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "From the agent" })
    ).toBeInTheDocument()
  })

  it("changes the date range from the menu", async () => {
    const user = userEvent.setup()
    const onDateRangeChange = vi.fn()

    render(<InboxScreen onDateRangeChange={onDateRangeChange} />)

    const trigger = screen.getByRole("button", { name: "Date range: Last 30 days" })
    await user.click(trigger)
    expect(await screen.findByRole("menu")).toBeInTheDocument()
    await user.click(screen.getByRole("menuitemradio", { name: "Last 7 days" }))
    expect(onDateRangeChange).toHaveBeenCalledWith("Last 7 days")
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    expect(
      screen.getByRole("button", { name: "Date range: Last 7 days" })
    ).toBeInTheDocument()
  })

  it("filters items and marks all as read from the more menu", async () => {
    const user = userEvent.setup()
    const onMarkAllRead = vi.fn()
    const onItemSelect = vi.fn()

    render(
      <InboxScreen
        items={ITEMS}
        onMarkAllRead={onMarkAllRead}
        onItemSelect={onItemSelect}
      />
    )

    const inboxList = screen.getByRole("list", { name: "Inbox items" })
    expect(within(inboxList).getAllByRole("listitem")).toHaveLength(3)
    expect(
      screen.getByRole("button", { name: /Update the quickstart/ })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /Mention in Introduction/ })
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Read" }))
    expect(
      screen.getByRole("button", { name: /Mention in Introduction/ })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /Update the quickstart/ })
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Unread" }))
    await user.click(
      screen.getByRole("button", { name: /Update the quickstart/ })
    )
    expect(onItemSelect).toHaveBeenCalledWith(ITEMS[0])

    await user.click(screen.getByRole("button", { name: "More actions" }))
    await user.click(
      await screen.findByRole("menuitem", { name: "Mark all as read" })
    )
    expect(onMarkAllRead).toHaveBeenCalledOnce()
    expect(screen.getByText("Nothing needs your attention")).toBeInTheDocument()
  })

  it("syncs when the items prop changes", () => {
    const { rerender } = render(<InboxScreen items={[ITEMS[0]!]} />)

    expect(
      screen.getByRole("button", { name: /Update the quickstart/ })
    ).toBeInTheDocument()

    rerender(<InboxScreen items={[ITEMS[2]!]} />)

    expect(
      screen.queryByRole("button", { name: /Update the quickstart/ })
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /Request access to docs/ })
    ).toBeInTheDocument()
  })

  it("resets the filter when the controlled section changes externally", async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <InboxScreen section="comment" items={ITEMS} />
    )

    const filterGroup = screen.getByRole("group", { name: "Inbox filter" })
    expect(
      within(filterGroup).getByRole("button", { name: "All" })
    ).toHaveAttribute("aria-pressed", "true")

    rerender(<InboxScreen section="verification" items={ITEMS} />)

    expect(
      within(filterGroup).getByRole("button", { name: "For me" })
    ).toHaveAttribute("aria-pressed", "true")
    expect(
      within(filterGroup).queryByRole("button", { name: "All" })
    ).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Needs verification" }))
    expect(
      screen.getByRole("button", { name: /Page needs verification/ })
    ).toBeInTheDocument()
  })

  it("switches the filter options for the verification section", async () => {
    const user = userEvent.setup()
    const { getByRole } = render(<InboxScreen items={ITEMS} />)

    await user.click(getByRole("button", { name: "Verification" }))
    expect(getByRole("button", { name: "For me" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
    await user.click(getByRole("button", { name: "Needs verification" }))
    expect(
      getByRole("button", { name: /Page needs verification/ })
    ).toBeInTheDocument()
    await user.click(getByRole("button", { name: "Verified" }))
    expect(
      screen.getByText("No verification updates right now")
    ).toBeInTheDocument()
  })
})
