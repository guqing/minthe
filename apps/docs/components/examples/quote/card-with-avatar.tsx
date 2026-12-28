"use client";

import { Avatar } from "@minthe-ui/ui/avatar";
import { Quote } from "@minthe-ui/ui/quote";

const AVATAR =
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=128&h=128&fit=crop&dpr=2&q=80";

const CardWithAvatarExample = () => (
  <Quote.Root className="w-full max-w-120" variant="card">
    <Quote.Text>Our docs are the first thing customers mention.</Quote.Text>
    <Quote.Attribution>
      <Avatar.Root aria-hidden="true" size={24}>
        <Avatar.Image src={AVATAR} />
        <Avatar.Fallback>Maya Chen</Avatar.Fallback>
      </Avatar.Root>
      Maya Chen
    </Quote.Attribution>
  </Quote.Root>
);

export default CardWithAvatarExample;