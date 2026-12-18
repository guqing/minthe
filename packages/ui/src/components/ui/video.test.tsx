import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  Video,
  VideoCaption,
  VideoControls,
  VideoEmbed,
  VideoEmbedCaption,
  VideoEmbedError,
  VideoEmbedLabel,
  VideoEmbedPlay,
  VideoEmbedPlayer,
  VideoEmbedPoster,
  VideoLabel,
  VideoLoop,
  VideoLoopCaption,
  VideoLoopMedia,
  VideoLoopPlayer,
  VideoLoopShow,
  VideoLoopToggle,
  VideoMedia,
  VideoPlay,
  VideoPlayer,
  VideoShow,
  VideoTime,
  VideoViewport,
  embedUrl,
  parseVideoUrl,
} from "./video"

describe("Video", () => {
  it("renders a player with media, controls, and caption", () => {
    const { container } = render(
      <Video>
        <VideoPlayer aria-label="Big Buck Bunny">
          <VideoViewport aspectRatio="4/3">
            <VideoMedia poster="/poster.jpg">
              <source src="/demo.mp4" type="video/mp4" />
              <track kind="captions" label="Español" src="/demo.vtt" />
            </VideoMedia>
          </VideoViewport>
          <VideoControls>
            <VideoPlay>
              <VideoShow when="paused">
                <VideoLabel>Play</VideoLabel>
              </VideoShow>
              <VideoShow when="playing">
                <VideoLabel>Pause</VideoLabel>
              </VideoShow>
            </VideoPlay>
            <VideoTime />
            <VideoTime type="duration" />
          </VideoControls>
        </VideoPlayer>
        <VideoCaption>Big Buck Bunny by Blender Foundation.</VideoCaption>
      </Video>
    )

    expect(container.querySelector('[data-slot="video"]')).toHaveAttribute(
      "data-component-item",
      "video"
    )
    expect(
      screen.getByRole("group", { name: "Big Buck Bunny" })
    ).toBeInTheDocument()
    const media = container.querySelector(
      '[data-slot="video-media"]'
    ) as HTMLVideoElement
    expect(media).toHaveAttribute("poster", "/poster.jpg")
    expect(media).toHaveAttribute("preload", "metadata")
    expect(media).toHaveAttribute("playsinline")
    expect(media).not.toHaveAttribute("controls")
    expect(
      container.querySelector('source[src="/demo.mp4"]')
    ).toBeInTheDocument()
    expect(media).toHaveTextContent("")
    expect(container.querySelector("track")).toHaveAttribute(
      "kind",
      "captions"
    )
    expect(screen.getByText("Play")).toBeInTheDocument()
    expect(screen.getByText("Big Buck Bunny by Blender Foundation.")).toHaveAttribute(
      "data-slot",
      "video-caption"
    )
    expect(
      container.querySelector('[data-slot="video-viewport"]')
    ).toHaveStyle({ "--video-aspect": "4/3" })
  })

  it("loads metadata once a postered player is near the viewport", () => {
    const observe = vi.fn()
    const disconnect = vi.fn()
    let callback: IntersectionObserverCallback | undefined
    let options: IntersectionObserverInit | undefined
    const original = globalThis.IntersectionObserver

    class MockIntersectionObserver {
      root = null
      rootMargin = ""
      thresholds: number[] = []
      constructor(
        next: IntersectionObserverCallback,
        observerOptions?: IntersectionObserverInit
      ) {
        callback = next
        options = observerOptions
      }
      observe = observe
      unobserve = vi.fn()
      disconnect = disconnect
      takeRecords(): IntersectionObserverEntry[] {
        return []
      }
    }

    globalThis.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver

    try {
      const { container } = render(
        <Video>
          <VideoPlayer aria-label="Poster video">
            <VideoViewport>
              <VideoMedia poster="/poster.jpg" src="/demo.mp4" />
            </VideoViewport>
          </VideoPlayer>
        </Video>
      )

      const media = container.querySelector("video") as HTMLVideoElement
      expect(media).toHaveAttribute("preload", "none")
      expect(observe).toHaveBeenCalledWith(media)
      expect(options).toEqual({ rootMargin: "200px" })

      act(() => {
        callback?.(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          {} as IntersectionObserver
        )
      })
      expect(media).toHaveAttribute("preload", "metadata")
      expect(disconnect).toHaveBeenCalled()
    } finally {
      if (original) globalThis.IntersectionObserver = original
      else Reflect.deleteProperty(globalThis, "IntersectionObserver")
    }
  })

  it("respects an explicit preload prop with a poster", () => {
    const { container } = render(
      <Video>
        <VideoPlayer aria-label="Explicit preload">
          <VideoViewport>
            <VideoMedia poster="/poster.jpg" preload="auto" src="/demo.mp4" />
          </VideoViewport>
        </VideoPlayer>
      </Video>
    )

    const media = container.querySelector("video") as HTMLVideoElement
    expect(media).toHaveAttribute("preload", "auto")
  })

  it("switches the play button state on media events", () => {
    const { container } = render(
      <Video>
        <VideoPlayer aria-label="States">
          <VideoViewport>
            <VideoMedia src="/demo.mp4" />
          </VideoViewport>
          <VideoControls>
            <VideoPlay>
              <VideoShow when="paused">
                <VideoLabel>Play</VideoLabel>
              </VideoShow>
              <VideoShow when="playing">
                <VideoLabel>Pause</VideoLabel>
              </VideoShow>
            </VideoPlay>
          </VideoControls>
        </VideoPlayer>
      </Video>
    )

    const media = container.querySelector("video") as HTMLVideoElement
    expect(screen.getByText("Play")).toBeInTheDocument()
    fireEvent.play(media)
    expect(screen.getByText("Pause")).toBeInTheDocument()
    fireEvent.pause(media)
    expect(screen.getByText("Play")).toBeInTheDocument()
  })

  it("renders a muted GIF-style loop", () => {
    const { container } = render(
      <VideoLoop>
        <VideoLoopPlayer aspectRatio="1/1">
          <VideoLoopMedia aria-label="Drag a row" src="/loop.mp4" />
          <VideoLoopToggle>
            <VideoLoopShow when="paused">
              <VideoLabel>Play animation</VideoLabel>
            </VideoLoopShow>
            <VideoLoopShow when="playing">
              <VideoLabel>Pause animation</VideoLabel>
            </VideoLoopShow>
          </VideoLoopToggle>
        </VideoLoopPlayer>
        <VideoLoopCaption>Plays muted on a loop.</VideoLoopCaption>
      </VideoLoop>
    )

    const media = container.querySelector(
      '[data-slot="video-loop-media"]'
    ) as HTMLVideoElement
    expect(media).toHaveAttribute("src", "/loop.mp4")
    expect(media).toHaveAttribute("aria-label", "Drag a row")
    expect(media).toHaveAttribute("loop")
    expect(media.muted).toBe(true)
    expect(media).toHaveAttribute("playsinline")
    expect(media).not.toHaveAttribute("controls")
    expect(screen.getByText("Play animation")).toBeInTheDocument()
    expect(screen.getByText("Plays muted on a loop.")).toHaveAttribute(
      "data-slot",
      "video-loop-caption"
    )
  })

  it("loads the provider iframe only after the facade is clicked", async () => {
    const user = userEvent.setup()
    const { container } = render(
      <VideoEmbed>
        <VideoEmbedPlayer
          src="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          title="Launch video"
        >
          <VideoEmbedPoster />
          <VideoEmbedPlay>
            <VideoEmbedLabel>Play</VideoEmbedLabel>
          </VideoEmbedPlay>
          <VideoEmbedError>Invalid video link.</VideoEmbedError>
        </VideoEmbedPlayer>
        <VideoEmbedCaption>Loads from YouTube.</VideoEmbedCaption>
      </VideoEmbed>
    )

    expect(container.querySelector("iframe")).not.toBeInTheDocument()
    expect(
      container.querySelector('[data-slot="video-embed-poster"]')
    ).toHaveAttribute(
      "src",
      "https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
    )
    expect(
      container.querySelector('[data-slot="video-embed-player"]')
    ).toHaveAttribute("data-provider", "youtube")

    await user.click(screen.getByRole("button", { name: "Play" }))
    const iframe = container.querySelector("iframe")
    expect(iframe).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
    )
    expect(iframe).toHaveAttribute("title", "Launch video")
    expect(
      screen.queryByRole("button", { name: "Play" })
    ).not.toBeInTheDocument()
  })

  it("shows an error for unsupported links", () => {
    render(
      <VideoEmbed>
        <VideoEmbedPlayer src="https://example.com/video" title="Unknown">
          <VideoEmbedError>This link is not supported.</VideoEmbedError>
        </VideoEmbedPlayer>
      </VideoEmbed>
    )

    expect(screen.getByRole("status")).toHaveTextContent(
      "This link is not supported."
    )
  })
})

describe("parseVideoUrl", () => {
  it("parses YouTube, Vimeo, and Loom links", () => {
    expect(parseVideoUrl("https://youtu.be/abc123")).toMatchObject({
      provider: "youtube",
      id: "abc123",
    })
    expect(parseVideoUrl("https://vimeo.com/76979871")).toMatchObject({
      provider: "vimeo",
      id: "76979871",
    })
    expect(
      parseVideoUrl("https://www.loom.com/share/abcdef123456")
    ).toMatchObject({ provider: "loom", id: "abcdef123456" })
    expect(parseVideoUrl("https://example.com/video")).toBeNull()
  })

  it("builds embed URLs with autoplay", () => {
    const youtube = parseVideoUrl("https://www.youtube.com/watch?v=abc123")
    expect(youtube && embedUrl(youtube)).toBe(
      "https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0"
    )
    const vimeo = parseVideoUrl("https://vimeo.com/76979871")
    expect(vimeo && embedUrl(vimeo)).toBe(
      "https://player.vimeo.com/video/76979871?autoplay=1"
    )
    const loom = parseVideoUrl("https://www.loom.com/share/abcdef123456")
    expect(loom && embedUrl(loom)).toBe(
      "https://www.loom.com/embed/abcdef123456?autoplay=1"
    )
  })
})
