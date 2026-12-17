"use client"

import { useState } from "react"
import { Download, Link2 } from "lucide-react"
import {
  Embed,
  EmbedContent,
  EmbedDescription,
  EmbedIcon,
  EmbedKind,
  EmbedLink,
  EmbedMeta,
  EmbedThumbnail,
  EmbedTile,
  EmbedTitle,
} from "@minthe/ui/embed"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

type EmbedType = "link" | "file"
type Thumbnail = "image" | "icon"

function EmbedPreview({
  type,
  thumbnail,
}: {
  type: EmbedType
  thumbnail: Thumbnail
}) {
  if (type === "file") {
    return (
      <Embed className="w-full max-w-120">
        <EmbedTile />
        <EmbedContent>
          <EmbedTitle>
            <EmbedLink download href="/changelog/mint-leaves.jpg">
              mint-leaves.jpg
            </EmbedLink>
          </EmbedTitle>
          <EmbedMeta>
            <EmbedKind>JPEG image</EmbedKind>
            130 KB
          </EmbedMeta>
        </EmbedContent>
        <EmbedIcon>
          <Download />
        </EmbedIcon>
      </Embed>
    )
  }
  return (
    <Embed className="w-full max-w-120">
      <EmbedContent>
        <EmbedTitle>
          <EmbedLink href="https://mintlify.com/docs/settings/global">
            Global settings
          </EmbedLink>
        </EmbedTitle>
        <EmbedDescription>mintlify.com/docs/settings/global</EmbedDescription>
      </EmbedContent>
      <EmbedThumbnail>
        {thumbnail === "image" ? (
          <img alt="" loading="lazy" src="/dialog/announcement.jpg" />
        ) : (
          <Link2 aria-hidden="true" />
        )}
      </EmbedThumbnail>
    </Embed>
  )
}

const linkCode = `import {
  Embed,
  EmbedContent,
  EmbedDescription,
  EmbedLink,
  EmbedThumbnail,
  EmbedTitle,
} from "@minthe/ui/embed";

<Embed>
  <EmbedContent>
    <EmbedTitle>
      <EmbedLink href="https://mintlify.com/docs/settings/global">
        Global settings
      </EmbedLink>
    </EmbedTitle>
    <EmbedDescription>mintlify.com/docs/settings/global</EmbedDescription>
  </EmbedContent>
  <EmbedThumbnail>
    <img alt="" loading="lazy" src="/dialog/announcement.jpg" />
  </EmbedThumbnail>
</Embed>`

const fileCode = `import { Download } from "lucide-react";
import {
  Embed,
  EmbedContent,
  EmbedIcon,
  EmbedKind,
  EmbedLink,
  EmbedMeta,
  EmbedTile,
  EmbedTitle,
} from "@minthe/ui/embed";

<Embed className="w-full max-w-120">
  <EmbedTile />
  <EmbedContent>
    <EmbedTitle>
      <EmbedLink download href="/changelog/mint-leaves.jpg">
        mint-leaves.jpg
      </EmbedLink>
    </EmbedTitle>
    <EmbedMeta>
      <EmbedKind>JPEG image</EmbedKind>
      130 KB
    </EmbedMeta>
  </EmbedContent>
  <EmbedIcon>
    <Download />
  </EmbedIcon>
</Embed>`

export function EmbedPlayground() {
  const [type, setType] = useState<EmbedType>("link")
  const [thumbnail, setThumbnail] = useState<Thumbnail>("image")

  return (
    <PlaygroundPanel
      language="tsx"
      code={type === "file" ? fileCode : linkCode}
      preview={<EmbedPreview type={type} thumbnail={thumbnail} />}
      controls={[
        {
          type: "segmented",
          label: "type",
          value: type,
          options: [
            { label: "link", value: "link" },
            { label: "file", value: "file" },
          ],
          onChange: (value) => setType(value as EmbedType),
        },
        {
          type: "segmented",
          label: "thumbnail",
          value: thumbnail,
          options: [
            { label: "image", value: "image" },
            { label: "icon", value: "icon" },
          ],
          onChange: (value) => setThumbnail(value as Thumbnail),
        },
      ]}
    />
  )
}
