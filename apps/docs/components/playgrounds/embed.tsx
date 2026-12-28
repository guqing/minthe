"use client"

import { useState } from "react"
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
} from "@minthe-ui/ui/embed"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const LinkIcon = () => (
  <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
    <path
      d="M6.5 10h7M8 6H5.5a4 4 0 0 0 0 8H8m4-8h2.5a4 4 0 0 1 0 8H12"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
)

const Download = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M8 2.5v8m0 0L5 7.5m3 3 3-3M3 13.5h10"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
)

type EmbedType = "link" | "file"
type Thumbnail = "image" | "icon"

function EmbedPreview({
  type,
  thumbnail,
  broken,
}: {
  type: EmbedType
  thumbnail: Thumbnail
  broken: boolean
}) {
  if (broken) {
    return (
      <Embed broken className="w-full max-w-120">
        <EmbedTile />
        <EmbedContent>
          <EmbedTitle>File unavailable</EmbedTitle>
          <EmbedMeta>This file was moved or deleted</EmbedMeta>
        </EmbedContent>
      </Embed>
    )
  }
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
          <EmbedLink href="https://example.com/docs/settings/global">
            Global settings
          </EmbedLink>
        </EmbedTitle>
        <EmbedDescription>example.com/docs/settings/global</EmbedDescription>
      </EmbedContent>
      <EmbedThumbnail>
        {thumbnail === "image" ? (
          <img alt="" loading="lazy" src="/dialog/announcement.jpg" />
        ) : (
          <LinkIcon />
        )}
      </EmbedThumbnail>
    </Embed>
  )
}

function linkCode(thumbnail: Thumbnail) {
  const iconHelpers =
    thumbnail === "icon"
      ? `
const LinkIcon = () => (
  <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
    <path
      d="M6.5 10h7M8 6H5.5a4 4 0 0 0 0 8H8m4-8h2.5a4 4 0 0 1 0 8H12"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
);
`
      : ""
  const thumbnailContent =
    thumbnail === "icon"
      ? `    <LinkIcon />`
      : `    <img alt="" loading="lazy" src="/dialog/announcement.jpg" />`
  return `import { Embed, EmbedContent, EmbedDescription, EmbedLink, EmbedThumbnail, EmbedTitle } from "@minthe-ui/ui/embed";
${iconHelpers}
<Embed>
  <EmbedContent>
    <EmbedTitle>
      <EmbedLink href="https://example.com/docs/settings/global">
        Global settings
      </EmbedLink>
    </EmbedTitle>
    <EmbedDescription>example.com/docs/settings/global</EmbedDescription>
  </EmbedContent>
  <EmbedThumbnail>
${thumbnailContent}
  </EmbedThumbnail>
</Embed>`
}

const fileCode = `import {
  Embed,
  EmbedContent,
  EmbedIcon,
  EmbedKind,
  EmbedLink,
  EmbedMeta,
  EmbedTile,
  EmbedTitle,
} from "@minthe-ui/ui/embed";

const Download = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M8 2.5v8m0 0L5 7.5m3 3 3-3M3 13.5h10"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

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
  const [broken, setBroken] = useState(false)

  return (
    <PlaygroundPanel
      ariaLabel="Embed playground preview"
      language="tsx"
      code={type === "file" ? fileCode : linkCode(thumbnail)}
      preview={
        <EmbedPreview broken={broken} thumbnail={thumbnail} type={type} />
      }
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
        ...(type === "file"
          ? []
          : [
              {
                type: "segmented" as const,
                label: "thumbnail",
                value: thumbnail,
                options: [
                  { label: "image", value: "image" },
                  { label: "icon", value: "icon" },
                ],
                onChange: (value: string) =>
                  setThumbnail(value as Thumbnail),
              },
            ]),
        {
          type: "switch",
          label: "broken",
          checked: broken,
          onChange: setBroken,
        },
      ]}
    />
  )
}
