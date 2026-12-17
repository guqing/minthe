"use client"

import { Frame, FrameCaption, FrameContent } from "@minthe/ui/frame"
import { Link } from "@minthe/ui/link"

export function FrameImageWithCaptionDemo() {
  return (
    <Frame className="w-full max-w-120">
      <FrameContent>
        <img
          alt="Mint leaves on a dark background"
          className="block h-auto w-full"
          height={768}
          loading="lazy"
          src="/changelog/mint-leaves.jpg"
          width={1376}
        />
      </FrameContent>
      <FrameCaption>
        The October cover. See the{" "}
        <Link className="text-14-regular" href="https://mintlify.com/docs">
          theming guide
        </Link>
      </FrameCaption>
    </Frame>
  )
}
