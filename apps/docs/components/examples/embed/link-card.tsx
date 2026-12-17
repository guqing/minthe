"use client"

import { ArrowUpRight } from "lucide-react"
import {
  Embed,
  EmbedAction,
  EmbedContent,
  EmbedDescription,
  EmbedIcon,
  EmbedMeta,
  EmbedTitle,
} from "@minthe/ui/embed"

export function EmbedLinkCardDemo() {
  return (
    <div className="w-full max-w-xl">
      <Embed interactive render={<a href="#embed-link-card" />}>
        <EmbedIcon>
          <ArrowUpRight />
        </EmbedIcon>
        <EmbedContent>
          <EmbedTitle>Mentha design tokens</EmbedTitle>
          <EmbedDescription>
            Semantic color, radius and typography reference.
          </EmbedDescription>
          <EmbedMeta>minthe.dev/docs/foundations/color</EmbedMeta>
        </EmbedContent>
        <EmbedAction>
          <ArrowUpRight aria-hidden="true" />
        </EmbedAction>
      </Embed>
    </div>
  )
}
