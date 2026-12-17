"use client"

import { ArrowUpRight, Globe } from "lucide-react"
import {
  Embed,
  EmbedAction,
  EmbedContent,
  EmbedDescription,
  EmbedIcon,
  EmbedMeta,
  EmbedTitle,
} from "@minthe/ui/embed"

export function EmbedExternalLinkDemo() {
  return (
    <div className="w-full max-w-xl">
      <Embed
        interactive
        render={
          <a href="https://mintlify.com" target="_blank" rel="noreferrer" />
        }
      >
        <EmbedIcon>
          <Globe />
        </EmbedIcon>
        <EmbedContent>
          <EmbedTitle>Mintlify documentation</EmbedTitle>
          <EmbedDescription>
            Guides, references and product updates.
          </EmbedDescription>
          <EmbedMeta>mintlify.com</EmbedMeta>
        </EmbedContent>
        <EmbedAction>
          <ArrowUpRight aria-hidden="true" />
        </EmbedAction>
      </Embed>
    </div>
  )
}
