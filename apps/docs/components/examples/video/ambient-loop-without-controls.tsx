"use client"

import { Video } from "@minthe/ui/video"

const sampleVideo =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"

export function VideoAmbientLoopWithoutControlsDemo() {
  return (
    <div className="w-full max-w-xl">
      <Video
        variant="loop"
        src={sampleVideo}
        title="Ambient product loop"
        aspectRatio="4/3"
        caption="Ambient background loop."
      />
    </div>
  )
}
