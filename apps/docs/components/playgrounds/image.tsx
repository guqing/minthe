"use client"

import { useState } from "react"
import { Image, ImageCaption, ImageMedia } from "@minthe-ui/ui/image"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Image, ImageMedia } from "@minthe-ui/ui/image";

<Image className="w-full max-w-100">
  <ImageMedia>
    <img
      alt="Mint leaves on a dark background"
      height={768}
      loading="lazy"
      src="/changelog/mint-leaves.jpg"
      width={1376}
    />
  </ImageMedia>
</Image>`

export function ImagePlayground() {
  const [frame, setFrame] = useState(false)
  const [caption, setCaption] = useState(false)

  return (
    <PlaygroundPanel
      ariaLabel="Image playground preview"
      language="tsx"
      code={code}
      preview={
        <Image className="w-full max-w-100" frame={frame}>
          <ImageMedia>
            <img
              alt="Mint leaves on a dark background"
              height={768}
              loading="lazy"
              src="/changelog/mint-leaves.jpg"
              width={1376}
            />
          </ImageMedia>
          {caption ? (
            <ImageCaption>Mint leaves on a dark background.</ImageCaption>
          ) : null}
        </Image>
      }
      controls={[
        {
          type: "switch",
          label: "frame",
          checked: frame,
          onChange: setFrame,
        },
        {
          type: "switch",
          label: "caption",
          checked: caption,
          onChange: setCaption,
        },
      ]}
    />
  )
}
