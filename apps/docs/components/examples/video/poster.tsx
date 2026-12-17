"use client"

import { Video } from "@minthe/ui/video"

const sampleVideo =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"

const POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='480'%3E%3Crect width='640' height='480' fill='rgb(76%2C187%2C165)'/%3E%3Ccircle cx='320' cy='240' r='56' fill='white' fill-opacity='0.85'/%3E%3C/svg%3E"

export function VideoPosterDemo() {
  return (
    <div className="w-full max-w-xl">
      <Video
        src={sampleVideo}
        title="Flower sample with poster"
        poster={POSTER}
        aspectRatio="4/3"
        caption="A poster image shows before the first frame loads."
      />
    </div>
  )
}
