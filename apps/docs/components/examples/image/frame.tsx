"use client"

import { Image, ImageMedia } from "@minthe/ui/image"

export function ImageFrameDemo() {
  return (
    <Image className="w-full max-w-120" frame>
      <ImageMedia>
        <img
          alt="Green hills under low clouds"
          height={312}
          loading="lazy"
          src="/dialog/announcement.jpg"
          width={800}
        />
      </ImageMedia>
    </Image>
  )
}
