"use client"

import { Video } from "@minthe/ui/video"

export function VideoEmbedDemo() {
  return (
    <div className="w-full max-w-xl">
      <Video
        variant="embed"
        src="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        title="Click to load YouTube video"
        caption="Click the facade to load the third-party iframe."
      />
    </div>
  )
}
