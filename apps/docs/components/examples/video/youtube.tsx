"use client"

import {
  VideoEmbed,
  VideoEmbedCaption,
  VideoEmbedError,
  VideoEmbedLabel,
  VideoEmbedPlay,
  VideoEmbedPlayer,
  VideoEmbedPoster,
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

export function VideoYoutubeDemo() {
  return (
    <VideoEmbed className="w-full max-w-160">
      <VideoEmbedPlayer
        src="https://www.youtube.com/watch?v=aqz-KE-bpKQ"
        title="Big Buck Bunny on YouTube"
      >
        <VideoEmbedPoster />
        <VideoEmbedPlay>
          <PlayLargeIcon />
          <VideoEmbedLabel>Play</VideoEmbedLabel>
        </VideoEmbedPlay>
        <VideoEmbedError>
          This link is not a YouTube, Vimeo, or Loom video.
        </VideoEmbedError>
      </VideoEmbedPlayer>
      <VideoEmbedCaption>
        Loads from YouTube when you press play.
      </VideoEmbedCaption>
    </VideoEmbed>
  )
}
