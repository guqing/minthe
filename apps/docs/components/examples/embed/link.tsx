"use client"

import { Link2 } from "lucide-react"
import {
  Embed,
  EmbedContent,
  EmbedDescription,
  EmbedLink,
  EmbedThumbnail,
  EmbedTitle,
} from "@minthe/ui/embed"

export function EmbedLinkDemo() {
  return (
    <div className="flex w-full max-w-120 flex-col gap-3">
      <Embed>
        <EmbedContent>
          <EmbedTitle>
            <EmbedLink href="https://mintlify.com/docs/settings/global">
              Global settings
            </EmbedLink>
          </EmbedTitle>
          <EmbedDescription>
            mintlify.com/docs/settings/global
          </EmbedDescription>
        </EmbedContent>
        <EmbedThumbnail>
          <img alt="" loading="lazy" src="/dialog/announcement.jpg" />
        </EmbedThumbnail>
      </Embed>
      <Embed>
        <EmbedContent>
          <EmbedTitle>
            <EmbedLink href="https://mintlify.com/blog">Mintlify blog</EmbedLink>
          </EmbedTitle>
          <EmbedDescription>mintlify.com/blog</EmbedDescription>
        </EmbedContent>
        <EmbedThumbnail>
          <Link2 aria-hidden="true" />
        </EmbedThumbnail>
      </Embed>
    </div>
  )
}
