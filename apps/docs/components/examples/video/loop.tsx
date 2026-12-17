"use client"

import {
  VideoLoop,
  VideoLoopCaption,
  VideoLoopLabel,
  VideoLoopMedia,
  VideoLoopPlayer,
  VideoLoopShow,
  VideoLoopToggle,
} from "@minthe/ui/video"

const PlayLargeIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="20"
    viewBox="0 0 20 20"
    width="20"
  >
    <path
      d="M6.38 1.9C5.41 1.31 4.17 2.01 4.17 3.15V16.85C4.17 17.99 5.41 18.69 6.38 18.1L17.69 11.25C18.63 10.68 18.63 9.32 17.69 8.75L6.38 1.9Z"
      fill="currentColor"
    />
  </svg>
)

const PauseLargeIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="20"
    viewBox="0 0 20 20"
    width="20"
  >
    <rect fill="currentColor" height="15" rx="1.5" width="4.5" x="4" y="2.5" />
    <rect
      fill="currentColor"
      height="15"
      rx="1.5"
      width="4.5"
      x="11.5"
      y="2.5"
    />
  </svg>
)

export function VideoLoopDemo() {
  return (
    <VideoLoop className="w-full max-w-160">
      <VideoLoopPlayer>
        <VideoLoopMedia
          aria-label="Light moving across a mint leaf"
          poster="/video/mint-poster.jpg"
          src="/video/mint.mp4"
        />
        <VideoLoopToggle>
          <VideoLoopShow when="playing">
            <PauseLargeIcon />
            <VideoLoopLabel>Pause animation</VideoLoopLabel>
          </VideoLoopShow>
          <VideoLoopShow when="paused">
            <PlayLargeIcon />
            <VideoLoopLabel>Play animation</VideoLoopLabel>
          </VideoLoopShow>
        </VideoLoopToggle>
      </VideoLoopPlayer>
      <VideoLoopCaption>
        Plays muted on a loop once it is on screen, unless the system asks for
        less motion.
      </VideoLoopCaption>
    </VideoLoop>
  )
}
