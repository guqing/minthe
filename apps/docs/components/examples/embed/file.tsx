"use client"

import {
  Embed,
  EmbedContent,
  EmbedIcon,
  EmbedKind,
  EmbedLink,
  EmbedMeta,
  EmbedTile,
  EmbedTitle,
} from "@minthe/ui/embed"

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

export function EmbedFileDemo() {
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
