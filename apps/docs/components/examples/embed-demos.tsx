"use client"

import { ArrowUpRight, FileText } from "lucide-react"
import {
  Embed,
  EmbedAction,
  EmbedContent,
  EmbedDescription,
  EmbedIcon,
  EmbedMeta,
  EmbedTitle,
} from "@minthe/ui/embed"

export function EmbedDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Embed
        interactive
        render={<a href="#embed-link-card" />}
      >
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
          <ArrowUpRight />
        </EmbedAction>
      </Embed>

      <Embed>
        <EmbedIcon>
          <FileText />
        </EmbedIcon>
        <EmbedContent>
          <EmbedTitle>brand-guidelines.pdf</EmbedTitle>
          <EmbedDescription>
            Logo usage, spacing and color rules for 2026.
          </EmbedDescription>
          <EmbedMeta>2.4 MB · PDF</EmbedMeta>
        </EmbedContent>
        <EmbedAction>
          <FileText />
        </EmbedAction>
      </Embed>
    </div>
  )
}
