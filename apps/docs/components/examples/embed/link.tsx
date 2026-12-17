"use client"

import { Embed } from "@minthe/ui/embed";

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

const LinkExample = () => (
  <div className="flex w-full max-w-120 flex-col gap-3">
    <Embed.Root>
      <Embed.Content>
        <Embed.Title>
          <Embed.Link href="https://mintlify.com/docs/settings/global">
            Global settings
          </Embed.Link>
        </Embed.Title>
        <Embed.Description>mintlify.com/docs/settings/global</Embed.Description>
      </Embed.Content>
      <Embed.Thumbnail>
        <img alt="" loading="lazy" src="/dialog/announcement.jpg" />
      </Embed.Thumbnail>
    </Embed.Root>
    <Embed.Root>
      <Embed.Content>
        <Embed.Title>
          <Embed.Link href="https://mintlify.com/blog">
            Mintlify blog
          </Embed.Link>
        </Embed.Title>
        <Embed.Description>mintlify.com/blog</Embed.Description>
      </Embed.Content>
      <Embed.Thumbnail>
        <LinkIcon />
      </Embed.Thumbnail>
    </Embed.Root>
  </div>
);

export default LinkExample;
