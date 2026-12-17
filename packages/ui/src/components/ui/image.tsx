"use client"

import * as React from "react"
import { ZoomIn } from "lucide-react"
import { cn } from "@/lib/cn"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export interface ImageProps
  extends Omit<React.ComponentProps<"img">, "src" | "alt"> {
  src: string
  alt: string
  caption?: React.ReactNode
  frame?: boolean
  zoom?: boolean
  zoomLabel?: string
}

function Image({
  src,
  alt,
  caption,
  frame = false,
  zoom = true,
  zoomLabel,
  className,
  ...imgProps
}: ImageProps) {
  const image = (
    <img
      data-slot="image-img"
      src={src}
      alt={alt}
      className="block h-auto w-full rounded-md"
      {...imgProps}
    />
  )

  const media = zoom ? (
    <Dialog>
      <DialogTrigger
        data-slot="image-zoom-trigger"
        aria-label={zoomLabel ?? `Zoom image: ${alt}`}
        className="group/image-trigger relative block w-full cursor-zoom-in rounded-md outline-none focus-visible:shadow-focus-ring"
      >
        {image}
        <span
          data-slot="image-zoom-hint"
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 flex size-7 items-center justify-center rounded-md bg-background/90 text-icon opacity-0 shadow-weak transition-opacity group-hover/image-trigger:opacity-100 group-focus-visible/image-trigger:opacity-100 [&_svg]:size-4"
        >
          <ZoomIn />
        </span>
      </DialogTrigger>
      <DialogContent className="max-w-[min(90vw,64rem)] p-2 sm:max-w-[min(90vw,64rem)]">
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <img
          data-slot="image-zoom-img"
          src={src}
          alt={alt}
          className="mx-auto block h-auto max-h-[80vh] w-auto max-w-full rounded-md"
        />
      </DialogContent>
    </Dialog>
  ) : (
    image
  )

  return (
    <figure
      data-slot="image"
      data-frame={frame ? "" : undefined}
      className={cn("flex flex-col gap-2", className)}
    >
      <div
        data-slot="image-media"
        className={cn(
          "overflow-hidden rounded-md",
          frame && "rounded-lg border border-border bg-muted p-2"
        )}
      >
        {media}
      </div>
      {caption ? (
        <figcaption
          data-slot="image-caption"
          className="text-meta-sm text-muted-foreground"
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

export { Image }
