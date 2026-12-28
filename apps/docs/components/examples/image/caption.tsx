"use client";

import { Image } from "@minthe-ui/ui/image";

const CaptionExample = () => (
  <Image.Root className="w-full max-w-120">
    <Image.Media>
      <img
        alt="Big Buck Bunny standing in a meadow"
        height={720}
        loading="lazy"
        src="/video/bunny-poster.jpg"
        width={1280}
      />
    </Image.Media>
    <Image.Caption>Big Buck Bunny, by the Blender Foundation.</Image.Caption>
  </Image.Root>
);

export default CaptionExample;