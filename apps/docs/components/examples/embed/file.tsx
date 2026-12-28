"use client"

import { Embed } from "@minthe-ui/ui/embed";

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

const FileExample = () => (
  <Embed.Root className="w-full max-w-120">
    <Embed.Tile />
    <Embed.Content>
      <Embed.Title>
        <Embed.Link download href="/changelog/mint-leaves.jpg">
          mint-leaves.jpg
        </Embed.Link>
      </Embed.Title>
      <Embed.Meta>
        <Embed.Kind>JPEG image</Embed.Kind>
        130 KB
      </Embed.Meta>
    </Embed.Content>
    <Embed.Icon>
      <Download />
    </Embed.Icon>
  </Embed.Root>
);

export default FileExample;
