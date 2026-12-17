"use client"

import { Pause, Play } from "lucide-react"
import {
  VideoLoop,
  VideoLoopCaption,
  VideoLoopLabel,
  VideoLoopMedia,
  VideoLoopPlayer,
  VideoLoopShow,
  VideoLoopToggle,
} from "@minthe/ui/video"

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
            <Pause aria-hidden="true" size={20} />
            <VideoLoopLabel>Pause animation</VideoLoopLabel>
          </VideoLoopShow>
          <VideoLoopShow when="paused">
            <Play aria-hidden="true" size={20} />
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
