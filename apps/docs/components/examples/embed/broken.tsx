"use client"

import { Embed } from "@minthe-ui/ui/embed";

const BrokenExample = () => (
  <Embed.Root broken className="w-full max-w-120">
    <Embed.Tile />
    <Embed.Content>
      <Embed.Title>File unavailable</Embed.Title>
      <Embed.Meta>This file was moved or deleted</Embed.Meta>
    </Embed.Content>
  </Embed.Root>
);

export default BrokenExample;
