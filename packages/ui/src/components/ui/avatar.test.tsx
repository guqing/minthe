import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "./avatar"

describe("Avatar", () => {
  it("renders a letter fallback derived from name", () => {
    render(
      <Avatar size="md">
        <AvatarFallback name="Ada Lovelace" />
      </Avatar>
    )

    const fallback = screen.getByText("AL")
    expect(fallback).toHaveAttribute("data-slot", "avatar-fallback")
    expect(fallback).toHaveClass("uppercase")
    expect(document.querySelector('[data-slot="avatar"]')).toHaveAttribute(
      "data-size",
      "md"
    )
  })

  it("renders an icon fallback and custom children", () => {
    render(
      <Avatar size="sm">
        <AvatarFallback>
          <svg data-testid="avatar-icon" aria-hidden="true" />
        </AvatarFallback>
      </Avatar>
    )

    expect(screen.getByTestId("avatar-icon")).toBeInTheDocument()
    expect(document.querySelector('[data-slot="avatar"]')).toHaveClass("size-6")
  })

  it("shows a shimmer while an image is loading", async () => {
    render(
      <Avatar size="lg">
        <AvatarImage src="https://example.com/ada.png" alt="Ada Lovelace" />
        <AvatarFallback name="Ada Lovelace" />
      </Avatar>
    )

    const root = document.querySelector('[data-slot="avatar"]')
    await waitFor(() => expect(root).toHaveAttribute("data-loading", ""))
    expect(
      document.querySelector('[data-slot="avatar-shimmer"]')
    ).toBeInTheDocument()
  })

  it("switches to the fallback when a mounted image errors", async () => {
    render(
      <Avatar>
        <AvatarImage src="/missing.png" alt="Ada Lovelace" keepMounted />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
    )

    const image = document.querySelector('[data-slot="avatar-image"]')
    expect(image).toBeInTheDocument()
    fireEvent.error(image!)

    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="avatar-shimmer"]')
      ).not.toBeInTheDocument()
    )
    expect(screen.getByText("AL")).toBeInTheDocument()
  })

  it("groups avatars with overlap styling", () => {
    render(
      <AvatarGroup data-testid="group">
        <Avatar size="sm">
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback>GH</AvatarFallback>
        </Avatar>
      </AvatarGroup>
    )

    expect(screen.getByTestId("group")).toHaveAttribute(
      "data-slot",
      "avatar-group"
    )
    expect(screen.getByText("AL")).toBeInTheDocument()
    expect(screen.getByText("GH")).toBeInTheDocument()
  })
})
