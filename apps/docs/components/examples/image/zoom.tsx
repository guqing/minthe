"use client"

import { Expand, Minus, Plus, X } from "lucide-react"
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
                  <X />
                </ImageLightboxClose>
              </ImageLightboxActions>
            </ImageLightboxContent>
          </ImageLightboxPortal>
        </ImageLightboxRoot>
      </ImageMedia>
    </Image>
  )
}
