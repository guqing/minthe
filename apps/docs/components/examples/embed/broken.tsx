"use client"

import {
  Embed,
  EmbedContent,
  EmbedMeta,
  EmbedTile,
  EmbedTitle,
} from "@minthe/ui/embed"

export function EmbedBrokenDemo() {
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
