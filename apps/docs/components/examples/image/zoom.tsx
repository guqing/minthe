"use client"

import {
  Image,
  ImageLightboxActions,
  ImageLightboxBackdrop,
  ImageLightboxClose,
  ImageLightboxContent,
  ImageLightboxExpand,
  ImageLightboxPortal,
  ImageLightboxRoot,
  ImageLightboxTrigger,
  ImageLightboxViewport,
  ImageLightboxZoomIn,
  ImageLightboxZoomOut,
  ImageMedia,
} from "@minthe/ui/image"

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
)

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
)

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
)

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
)

export function ImageZoomDemo() {
  return (
    <Image className="w-full max-w-120">
      <ImageMedia>
        <ImageLightboxRoot>
          <ImageLightboxTrigger>
            <img
              alt="Mint leaves on a dark background"
              height={768}
              loading="lazy"
              src="/changelog/mint-leaves.jpg"
              width={1376}
            />
          </ImageLightboxTrigger>
          <ImageLightboxExpand aria-label="Expand image: mint leaves">
            <Expand />
          </ImageLightboxExpand>
          <ImageLightboxPortal>
            <ImageLightboxBackdrop />
            <ImageLightboxContent aria-label="Mint leaves">
              <ImageLightboxViewport />
              <ImageLightboxActions>
                <ImageLightboxZoomOut aria-label="Zoom out">
                  <Minus />
                </ImageLightboxZoomOut>
                <ImageLightboxZoomIn aria-label="Zoom in">
                  <Plus />
                </ImageLightboxZoomIn>
                <ImageLightboxClose aria-label="Close">
                  <Cross />
                </ImageLightboxClose>
              </ImageLightboxActions>
            </ImageLightboxContent>
          </ImageLightboxPortal>
        </ImageLightboxRoot>
      </ImageMedia>
    </Image>
  )
}
