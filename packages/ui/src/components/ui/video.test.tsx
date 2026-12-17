import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Video } from "./video"

describe("Video", () => {
  it("renders a native controlled player with poster and caption", () => {
    const { container } = render(
      <Video
        src="https://example.com/demo.mp4"
        title="Product demo"
        poster="https://example.com/poster.jpg"
        caption="Two minute walkthrough"
        engine="native"
      />
    )

    const video = container.querySelector('[data-slot="video-player"]')
    expect(video).toHaveAttribute("src", "https://example.com/demo.mp4")
    expect(video).toHaveAttribute("poster", "https://example.com/poster.jpg")
    expect(video).toHaveAttribute("controls")
    expect(screen.getByText("Two minute walkthrough")).toHaveAttribute(
      "data-slot",
      "video-caption"
    )
  })

  it("falls back to native controls when video.js cannot initialize", async () => {
    const onEngineFallback = vi.fn()
    const { container } = render(
      <Video
        src="https://example.com/demo.mp4"
        title="Product demo"
        onEngineFallback={onEngineFallback}
      />
    )

    await waitFor(
      () =>
        expect(
          container.querySelector('[data-slot="video"]')
        ).toHaveAttribute("data-engine", "fallback"),
      { timeout: 5000 }
    )
    expect(onEngineFallback).toHaveBeenCalled()
    const video = container.querySelector('[data-slot="video-player"]')
    expect(video).toBeInTheDocument()
    expect(video).toHaveAttribute("controls")
  })

  it("renders a muted GIF-style looping video", () => {
    const { container } = render(
      <Video
        src="https://example.com/loop.mp4"
        title="Ambient loop"
        variant="loop"
      />
    )

    expect(
      container.querySelector('[data-slot="video"]')
    ).toHaveAttribute("data-variant", "loop")
    const video = container.querySelector("video") as HTMLVideoElement
    expect(video.loop).toBe(true)
    expect(video.autoplay).toBe(true)
    expect(video.muted).toBe(true)
    expect(video).not.toHaveAttribute("controls")
    expect(video).toHaveAttribute("playsinline")
  })

  it("loads a YouTube facade only after click", async () => {
    const user = userEvent.setup()
    const { container } = render(
      <Video
        src="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        title="Launch video"
        variant="embed"
      />
    )

    expect(container.querySelector("iframe")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Play Launch video" }))

    const iframe = container.querySelector('[data-slot="video-embed"]')
    expect(iframe).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
    )
    expect(iframe).toHaveAttribute("title", "Launch video")
    expect(
      screen.queryByRole("button", { name: "Play Launch video" })
    ).not.toBeInTheDocument()
  })

  it("builds Vimeo and Loom embed URLs", async () => {
    const user = userEvent.setup()
    const { container, rerender } = render(
      <Video
        src="https://vimeo.com/76979871"
        title="Vimeo clip"
        variant="embed"
      />
    )

    await user.click(screen.getByRole("button", { name: "Play Vimeo clip" }))
    expect(container.querySelector("iframe")).toHaveAttribute(
      "src",
      "https://player.vimeo.com/video/76979871?autoplay=1"
    )

    rerender(
      <Video
        src="https://www.loom.com/share/abcdef123456"
        title="Loom clip"
        variant="embed"
      />
    )
    await user.click(screen.getByRole("button", { name: "Play Loom clip" }))
    expect(container.querySelector("iframe")).toHaveAttribute(
      "src",
      "https://www.loom.com/embed/abcdef123456?autoplay=1"
    )
  })
})
