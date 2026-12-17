"use client"

import { Play } from "lucide-react"
import {
  VideoEmbed,
  VideoEmbedCaption,
  VideoEmbedError,
  VideoEmbedLabel,
  VideoEmbedPlay,
  VideoEmbedPlayer,
  VideoEmbedPoster,
} from "@minthe/ui/video"

export function VideoYoutubeDemo() {
  return (
    <VideoEmbed className="w-full max-w-160">
      <VideoEmbedPlayer
        src="https://www.youtube.com/watch?v=aqz-KE-bpKQ"
        title="Big Buck Bunny on YouTube"
      >
        <VideoEmbedPoster />
        <VideoEmbedPlay>
          <Play aria-hidden="true" size={20} />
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
