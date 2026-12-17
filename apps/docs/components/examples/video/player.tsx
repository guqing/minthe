"use client"

import { Video } from "@minthe/ui/video"

const sampleVideo =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"

export function VideoPlayerDemo() {
  return (
    <div className="w-full max-w-xl">
      <Video
        src={sampleVideo}
        title="Flower sample"
        caption="Native controls player without an extra player library."
      />
    </div>
  )
}
