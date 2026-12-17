import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  AvatarOverflow,
  type AvatarGroupSize,
} from "./avatar"

describe("Avatar", () => {
  it("renders a numeric size with the matching radius and fallback letter", () => {
    const { container } = render(
      <Avatar aria-label="Ada Lovelace" size={24}>
        <AvatarFallback>Ada Lovelace</AvatarFallback>
      </Avatar>
    )

    const root = container.querySelector('[data-component-item="avatar"]')!
    expect(root).toHaveAttribute("role", "img")
    expect(root).toHaveAttribute("aria-label", "Ada Lovelace")
    expect(root).toHaveAttribute("data-size", "24")
    expect(root.className).toContain("size-6")
    expect(root.className).toContain("rounded-3")
    expect(screen.getByText("A")).toHaveAttribute(
      "data-component-item",
      "avatar-fallback"
    )
  })

  it("renders the full first code point uppercased", () => {
    render(
      <Avatar size={32}>
        <AvatarFallback>grace hopper</AvatarFallback>
      </Avatar>
    )
    expect(screen.getByText("G")).toBeInTheDocument()
  })

  it("renders an icon fallback", () => {
    render(
      <Avatar aria-label="Guest" size={40}>
        <AvatarFallback>
          <svg data-testid="avatar-icon" />
        </AvatarFallback>
      </Avatar>
    )

    expect(screen.getByTestId("avatar-icon")).toBeInTheDocument()
    expect(
      document.querySelector('[data-component-item="avatar"]')!.className
    ).toContain("size-10")
  })

  it("renders a seeded dither pattern until the image loads", () => {
    const { container } = render(
      <Avatar aria-label="Acme docs" seed="acme-docs" size={40}>
        <AvatarFallback>Acme docs</AvatarFallback>
      </Avatar>
    )

    const root = container.querySelector('[data-component-item="avatar"]')!
    expect(root.querySelector("svg[data-seed]")).toBeInTheDocument()
    expect(root.className).toContain("**:data-fallback:hidden")
  })

  it("shows the built-in shimmer while an image loads", async () => {
    const { container } = render(
      <Avatar aria-label="Ada Lovelace" size={24}>
        <AvatarImage src="https://example.com/ada.png" />
        <AvatarFallback>Ada Lovelace</AvatarFallback>
      </Avatar>
    )

    const root = container.querySelector('[data-component-item="avatar"]')!
    await waitFor(() =>
      expect(
        root.querySelector('[data-loading]')
      ).toBeInTheDocument()
    )
    expect(root.className).toContain(
      "[&:has(>[data-loading])]:bg-surface-special-gray"
    )
  })

  it("drops the shimmer when the image errors", async () => {
    const { container } = render(
      <Avatar aria-label="Ada Lovelace" size={24}>
        <AvatarImage src="/missing.png" keepMounted />
        <AvatarFallback>Ada Lovelace</AvatarFallback>
      </Avatar>
    )

    const image = container.querySelector("img")
    expect(image).toBeInTheDocument()
    fireEvent.error(image!)
    await waitFor(() =>
      expect(
        container.querySelector('[data-loading]')
      ).not.toBeInTheDocument()
    )
  })

  it("overlaps group avatars and renders the overflow component", () => {
    const hiddenRef: { current: React.ReactNode[] | null } = { current: null }
    const Overflow = ({
      hidden,
      size,
    }: {
      hidden: React.ReactNode[]
      size: AvatarGroupSize
    }) => {
      hiddenRef.current = hidden
      return <AvatarOverflow count={hidden.length} size={size} />
    }

    render(
      <AvatarGroup
        aria-label="Collaborators"
        max={2}
        overflow={Overflow}
        size={32}
      >
        <Avatar aria-label="Ada" size={32}>
          <AvatarFallback>Ada</AvatarFallback>
        </Avatar>
        <Avatar aria-label="Grace" size={32}>
          <AvatarFallback>Grace</AvatarFallback>
        </Avatar>
        <Avatar aria-label="Linus" size={32}>
          <AvatarFallback>Linus</AvatarFallback>
        </Avatar>
        <Avatar aria-label="Margaret" size={32}>
          <AvatarFallback>Margaret</AvatarFallback>
        </Avatar>
      </AvatarGroup>
    )

    const group = screen.getByRole("group", { name: "Collaborators" })
    expect(group.className).toContain("[&>*:not(:first-child)]:-ms-1.5")
    expect(group.querySelectorAll('[data-component-item="avatar"]')).toHaveLength(2)
    expect(hiddenRef.current).toHaveLength(2)
    const overflow = screen.getByRole("button", { name: "2 more" })
    expect(overflow).toBeInTheDocument()
    expect(
      overflow.querySelector('[data-component-item="avatar-overflow-icon"]')
    ).toBeInTheDocument()
  })
})
