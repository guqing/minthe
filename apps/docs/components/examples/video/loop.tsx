"use client"

import { Video } from "@minthe/ui/video"

const sampleVideo =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"

export function VideoLoopDemo() {
  return (
    <div className="w-full max-w-xl">
      <Video
        variant="loop"
        src={sampleVideo}
        title="Ambient loop"
        aspectRatio="4/3"
        caption="GIF-style loop: muted, autoplaying and without controls."
      />
    </div>
  )
}
