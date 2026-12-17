"use client"

import { Video } from "@minthe/ui/video"

const sampleVideo =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"

export function VideoPlayerDemo() {
  return (
    <Video
      src={sampleVideo}
      title="Flower sample"
      caption="controls 播放器，video.js 不可用时回退到原生 video 控件。"
    />
  )
}

export function VideoLoopDemo() {
  return (
    <Video
      variant="loop"
      src={sampleVideo}
      title="Ambient loop"
      aspectRatio="4/3"
      caption="GIF 风格循环：静音、自动播放、无控件。"
    />
  )
}

export function VideoEmbedDemo() {
  return (
    <Video
      variant="embed"
      src="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
      title="Click to load YouTube video"
      caption="点击封面后才加载第三方 iframe。"
    />
  )
}
