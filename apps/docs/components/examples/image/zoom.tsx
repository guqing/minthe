"use client";

import { Image } from "@minthe-ui/ui/image";
import { ImageLightbox } from "@minthe-ui/ui/image";

const Expand = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const Plus = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M8 3.5V8M8 8V12.5M8 8H3.5M8 8H12.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
);

const Minus = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M3.5 8H12.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
);

const Cross = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M4 4l8 8M12 4l-8 8"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
);

const ZoomExample = () => (
  <Image.Root className="w-full max-w-120">
    <Image.Media>
      <ImageLightbox.Root>
        <ImageLightbox.Trigger>
          <img
            alt="Mint leaves on a dark background"
            height={768}
            loading="lazy"
            src="/changelog/mint-leaves.jpg"
            width={1376}
          />
        </ImageLightbox.Trigger>
        <ImageLightbox.Expand aria-label="Expand image: mint leaves">
          <Expand />
        </ImageLightbox.Expand>
        <ImageLightbox.Portal>
          <ImageLightbox.Backdrop />
          <ImageLightbox.Content aria-label="Mint leaves">
            <ImageLightbox.Viewport />
            <ImageLightbox.Actions>
              <ImageLightbox.ZoomOut aria-label="Zoom out">
                <Minus />
              </ImageLightbox.ZoomOut>
              <ImageLightbox.ZoomIn aria-label="Zoom in">
                <Plus />
              </ImageLightbox.ZoomIn>
              <ImageLightbox.Close aria-label="Close">
                <Cross />
              </ImageLightbox.Close>
            </ImageLightbox.Actions>
          </ImageLightbox.Content>
        </ImageLightbox.Portal>
      </ImageLightbox.Root>
    </Image.Media>
  </Image.Root>
);

export default ZoomExample;