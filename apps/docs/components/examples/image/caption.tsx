"use client"

import { Image, ImageCaption, ImageMedia } from "@minthe/ui/image"

export function ImageCaptionDemo() {
  return (
    <Image className="w-full max-w-120">
      <ImageMedia>
        <img
          alt="Big Buck Bunny standing in a meadow"
          height={720}
          loading="lazy"
          src="/video/bunny-poster.jpg"
          width={1280}
        />
      </ImageMedia>
      <ImageCaption>Big Buck Bunny, by the Blender Foundation.</ImageCaption>
    </Image>
  )
}
