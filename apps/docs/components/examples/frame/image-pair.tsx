"use client"

import { Frame } from "@minthe-ui/ui/frame";

const ImagePairExample = () => (
  <Frame.Root className="w-full max-w-120">
    <Frame.Content>
      <img
        alt="A pine forest below a granite cliff"
        height={464}
        loading="lazy"
        src="/dialog/changelog-1.jpg"
        width={1086}
      />
      <img
        alt="A city skyline along a lake at sunset"
        height={464}
        loading="lazy"
        src="/dialog/changelog-2.jpg"
        width={1086}
      />
    </Frame.Content>
    <Frame.Caption>The covers of the last two releases.</Frame.Caption>
  </Frame.Root>
);

export default ImagePairExample;
