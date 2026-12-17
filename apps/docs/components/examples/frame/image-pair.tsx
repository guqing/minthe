"use client"

import { Frame, FrameCaption, FrameContent } from "@minthe/ui/frame"

export function FrameImagePairDemo() {
  return (
    <Frame className="w-full max-w-120">
      <FrameContent>
        <img
          alt="A pine forest below a granite cliff"
          height={464}
          loading="lazy"
          src="/dialog/changelog-1.jpg"
          width={1086}
        />
        <img
          alt="A city skyline along a lake at sunset"
          height={464}
          loading="lazy"
          src="/dialog/changelog-2.jpg"
          width={1086}
        />
      </FrameContent>
      <FrameCaption>The covers of the last two releases.</FrameCaption>
    </Frame>
  )
}
