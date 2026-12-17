"use client"

import { Video } from "@minthe/ui/video"

const sampleVideo =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"

const POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='480' height='480'%3E%3Crect width='480' height='480' fill='rgb(76%2C187%2C165)'/%3E%3Ccircle cx='240' cy='240' r='48' fill='white' fill-opacity='0.85'/%3E%3C/svg%3E"

export function VideoAmbientLoopWithoutControlsDemo() {
  return (
    <div className="w-full max-w-sm">
      <Video
        variant="loop"
        src={sampleVideo}
        poster={POSTER}
        title="Ambient product loop"
        aspectRatio="1/1"
        caption="Square ambient loop with a poster frame."
      />
    </div>
  )
}
