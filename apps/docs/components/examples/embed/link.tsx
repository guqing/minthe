"use client"

import {
  Embed,
  EmbedContent,
  EmbedDescription,
  EmbedLink,
  EmbedThumbnail,
  EmbedTitle,
} from "@minthe/ui/embed"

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
          <LinkIcon />
        </EmbedThumbnail>
      </Embed>
    </div>
  )
}
