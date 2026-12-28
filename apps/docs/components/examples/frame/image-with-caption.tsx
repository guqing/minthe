"use client"

import { Frame } from "@minthe-ui/ui/frame";
import { Link } from "@minthe-ui/ui/link";

const ImageWithCaptionExample = () => (
  <Frame.Root className="w-full max-w-120">
    <Frame.Content>
      <img
        alt="Mint leaves on a dark background"
        className="block h-auto w-full"
        height={768}
        loading="lazy"
        src="/changelog/mint-leaves.jpg"
        width={1376}
      />
    </Frame.Content>
    <Frame.Caption>
      The October cover. See the{" "}
      <Link className="text-14-regular" href="https://example.com/docs">
        theming guide
      </Link>
    </Frame.Caption>
  </Frame.Root>
);

export default ImageWithCaptionExample;
