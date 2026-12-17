"use client"

import * as React from "react"
import { Play } from "lucide-react"
import { cn } from "@/lib/cn"

export type VideoVariant = "player" | "loop" | "embed"
export type VideoProvider = "youtube" | "vimeo" | "loom"
export type VideoEngine = "videojs" | "native"
export type VideoAspectRatio = "16/9" | "4/3" | "1/1"

export type VideoProps = {
  src: string
  title: string
  variant?: VideoVariant
  provider?: VideoProvider
  poster?: string
  caption?: React.ReactNode
  aspectRatio?: VideoAspectRatio
  controls?: boolean
  autoPlay?: boolean
  loop?: boolean
  muted?: boolean
  engine?: VideoEngine
  onEngineFallback?: (error: unknown) => void
  className?: string
}

const aspectClasses: Record<VideoAspectRatio, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
}

function detectProvider(src: string): VideoProvider | null {
  if (/(?:youtube\.com|youtu\.be)/i.test(src)) return "youtube"
  if (/vimeo\.com/i.test(src)) return "vimeo"
  if (/loom\.com/i.test(src)) return "loom"
  return null
}

function parseYouTubeId(src: string) {
  if (/^[\w-]{11}$/.test(src)) return src
  try {
    const url = new URL(src)
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace(/^\//, "").split("/")[0] || null
    }
    const queryId = url.searchParams.get("v")
    if (queryId) return queryId
    const match = url.pathname.match(/\/(?:embed|shorts|live)\/([\w-]+)/)
    return match?.[1] ?? null
  } catch {
    return null
  }
}

function getEmbedUrl(provider: VideoProvider | null, src: string) {
  if (provider === "youtube") {
    const id = parseYouTubeId(src)
    return id
      ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`
      : src
  }
  if (provider === "vimeo") {
    if (/^\d+$/.test(src)) {
      return `https://player.vimeo.com/video/${src}?autoplay=1`
    }
    const match = src.match(/vimeo\.com\/(?:video\/)?(\d+)/)
    return match
      ? `https://player.vimeo.com/video/${match[1]}?autoplay=1`
      : src
  }
  if (provider === "loom") {
    const match = src.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/)
    if (match) return `https://www.loom.com/embed/${match[1]}?autoplay=1`
    if (/^[a-zA-Z0-9]+$/.test(src)) {
      return `https://www.loom.com/embed/${src}?autoplay=1`
    }
    return src
  }
  return src
}

const providerLabels: Record<VideoProvider, string> = {
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom",
}

function Video({
  src,
  title,
  variant = "player",
  provider,
  poster,
  caption,
  aspectRatio = "16/9",
  controls,
  autoPlay,
  loop,
  muted,
  engine = "videojs",
  onEngineFallback,
  className,
}: VideoProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const [activated, setActivated] = React.useState(false)
  const [resolvedEngine, setResolvedEngine] = React.useState<
    "native" | "videojs" | "fallback"
  >("native")
  const onEngineFallbackRef = React.useRef(onEngineFallback)
  React.useEffect(() => {
    onEngineFallbackRef.current = onEngineFallback
  }, [onEngineFallback])

  React.useEffect(() => {
    setActivated(false)
  }, [src])

  React.useEffect(() => {
    if (variant !== "player" || engine === "native") {
      setResolvedEngine("native")
      return
    }
    let cancelled = false
    let player: { dispose?: () => void } | null = null
    setResolvedEngine("native")

    import("video.js")
      .then((module) => {
        if (cancelled) return
        const element = videoRef.current
        if (!element) return
        try {
          const videojs = module.default as unknown as (
            target: HTMLElement,
            options?: Record<string, unknown>
          ) => { dispose?: () => void }
          player = videojs(element, {
            controls: true,
            preload: "metadata",
          })
          if (!cancelled) setResolvedEngine("videojs")
        } catch (error) {
          if (!cancelled) {
            setResolvedEngine("fallback")
            onEngineFallbackRef.current?.(error)
          }
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setResolvedEngine("fallback")
          onEngineFallbackRef.current?.(error)
        }
      })

    return () => {
      cancelled = true
      try {
        player?.dispose?.()
      } catch {
        // Disposing a partially initialized player can throw; native video stays usable.
      }
    }
  }, [variant, engine, src, controls])

  const isLoop = variant === "loop"
  const frameClass = cn(
    "relative w-full overflow-hidden rounded-lg border border-border bg-muted",
    aspectClasses[aspectRatio]
  )

  let content: React.ReactNode

  if (variant === "embed") {
    const resolvedProvider = provider ?? detectProvider(src)
    const embedUrl = getEmbedUrl(resolvedProvider, src)
    const providerLabel = resolvedProvider
      ? providerLabels[resolvedProvider]
      : "Video"
    content = activated ? (
      <iframe
        data-slot="video-embed"
        data-provider={resolvedProvider ?? undefined}
        src={embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="absolute inset-0 size-full border-0"
      />
    ) : (
      <button
        type="button"
        data-slot="video-facade"
        data-provider={resolvedProvider ?? undefined}
        aria-label={`Play ${title}`}
        onClick={() => setActivated(true)}
        className="group relative flex size-full items-center justify-center overflow-hidden bg-muted text-foreground focus-visible:shadow-focus-ring focus-visible:outline-none"
      >
        {poster ? (
          <img
            data-slot="video-poster"
            src={poster}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <span
            data-slot="video-poster-fallback"
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center font-mono text-meta-sm text-muted-foreground"
          >
            {providerLabel}
          </span>
        )}
        <span
          data-slot="video-play"
          aria-hidden="true"
          className="relative flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-strong transition-transform group-hover:scale-105"
        >
          <Play className="ml-0.5 size-5 fill-current" />
        </span>
        <span
          data-slot="video-provider"
          className="absolute bottom-2 left-2 rounded-sm bg-background/85 px-1.5 py-0.5 text-meta-sm text-muted-foreground"
        >
          {providerLabel}
        </span>
      </button>
    )
  } else {
    content = (
      <video
        ref={videoRef}
        data-slot="video-player"
        data-engine={resolvedEngine}
        data-variant={variant}
        src={src}
        poster={poster}
        controls={isLoop ? false : (controls ?? true)}
        autoPlay={isLoop ? (autoPlay ?? true) : (autoPlay ?? false)}
        loop={isLoop ? (loop ?? true) : (loop ?? false)}
        muted={isLoop ? (muted ?? true) : (muted ?? false)}
        playsInline
        preload="metadata"
        aria-label={title}
        className={cn(
          "size-full",
          isLoop ? "object-cover" : "object-contain"
        )}
      />
    )
  }

  return (
    <figure
      data-slot="video"
      data-component="video"
      data-variant={variant}
      data-engine={
        variant === "embed" ? undefined : resolvedEngine
      }
      className={cn("flex w-full flex-col gap-2", className)}
    >
      <div data-slot="video-frame" className={frameClass}>
        {content}
      </div>
      {caption ? (
        <figcaption
          data-slot="video-caption"
          className="text-meta-sm text-muted-foreground"
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

export { Video }
