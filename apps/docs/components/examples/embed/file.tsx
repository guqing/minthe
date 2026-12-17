"use client"

import { Download } from "lucide-react"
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
