"use client";

import { Image } from "@minthe-ui/ui/image";

const FrameExample = () => (
  <Image.Root className="w-full max-w-120" frame>
    <Image.Media>
      <img
        alt="Green hills under low clouds"
        height={312}
        loading="lazy"
        src="/dialog/announcement.jpg"
        width={800}
      />
    </Image.Media>
  </Image.Root>
);

export default FrameExample;