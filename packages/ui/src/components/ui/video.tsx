"use client"

import * as React from "react"
import { cn } from "@/lib/cn"

export type VideoAspectRatio = number | string

function aspectValue(value: VideoAspectRatio | undefined) {
  if (value === undefined) return "16/9"
  return String(value)
}

function formatTime(seconds: number, forceHours = false) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00"
  const total = Math.floor(seconds)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const secs = total % 60
  if (hours > 0 || forceHours) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
  }
  return `${minutes}:${String(secs).padStart(2, "0")}`
}

function formatSpoken(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0 seconds"
  const total = Math.floor(seconds)
  const minutes = Math.floor(total / 60)
  const secs = total % 60
  const parts: string[] = []
  if (minutes > 0) parts.push(`${minutes} ${minutes === 1 ? "minute" : "minutes"}`)
  parts.push(`${secs} ${secs === 1 ? "second" : "seconds"}`)
  return parts.join(" ")
}

const controlButtonBase =
  "inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden [a]:cursor-pointer data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 aria-busy:cursor-not-allowed [&_svg]:size-4 [&_svg]:shrink-0"

const controlIconButton =
  "py-1 text-text-main-base [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:not-data-active:hover:bg-surface-hover-base data-popup-open:bg-surface-hover-base data-active:bg-surface-special-gray data-active:text-text-main-strong px-0 relative -m-1 size-6 shrink-0 before:absolute before:-inset-x-0.5 before:-inset-y-1 before:content-[''] forced-colors:mx-0"

const circleButtonClass =
  "pointer-events-auto flex size-12 shrink-0 cursor-interactive touch-manipulation items-center justify-center rounded-full bg-surface-main-surface-0 shadow-weak outline-hidden select-none [print-color-adjust:exact] print:hidden forced-colors:border not-data-disabled:hover:bg-hover-base-surface-main-surface-0 focus-visible:shadow-weak-focus transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-icon-main-base"

const videoRootClass =
  "m-0 flex min-w-0 flex-col gap-1 rounded-box-10 bg-surface-main-surface-sunken-1 p-1 [--video-radius:calc(var(--corner-box-10)-4px)] [print-color-adjust:exact] print:break-inside-avoid forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0"

const videoCaptionClass =
  "m-0 min-w-0 px-2 py-1.5 text-14-regular wrap-anywhere text-text-main-weak ltr:text-left rtl:text-right [&>p]:m-0 [&>p+p]:mt-2"

type VideoPlayerState = {
  playing: boolean
  started: boolean
  ended: boolean
  muted: boolean
  volume: number
  currentTime: number
  duration: number
  fullscreen: boolean
  captionsOn: boolean
  error: boolean
  fast: boolean
  buffering: boolean
}

type VideoContextValue = VideoPlayerState & {
  videoRef: React.RefObject<HTMLVideoElement | null>
  playerRef: React.RefObject<HTMLDivElement | null>
  togglePlay: () => void
  seekTo: (time: number) => void
  seekBy: (delta: number) => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  toggleFullscreen: () => void
  toggleCaptions: () => void
  handlers: {
    onPlay: () => void
    onPause: () => void
    onTimeUpdate: () => void
    onLoadedMetadata: () => void
    onDurationChange: () => void
    onVolumeChange: () => void
    onEnded: () => void
    onWaiting: () => void
    onCanPlay: () => void
    onError: () => void
  }
}

const VideoContext = React.createContext<VideoContextValue | null>(null)

function useVideo() {
  const value = React.useContext(VideoContext)
  if (!value) throw new Error("Video parts must be rendered inside Video")
  return value
}

function Video({
  className,
  children,
  ...props
}: React.ComponentProps<"figure">) {
  return (
    <figure
      data-slot="video"
      data-component-item="video"
      data-component="video"
      className={cn(videoRootClass, className)}
      {...props}
    >
      {children}
    </figure>
  )
}

function VideoPlayer({
  className,
  children,
  onKeyDown,
  ...props
}: React.ComponentProps<"div">) {
  const [state, setState] = React.useState<VideoPlayerState>({
    playing: false,
    started: false,
    ended: false,
    muted: false,
    volume: 1,
    currentTime: 0,
    duration: 0,
    fullscreen: false,
    captionsOn: false,
    error: false,
    fast: false,
    buffering: false,
  })
  const videoRef = React.useRef<HTMLVideoElement | null>(null)
  const playerRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    const onFullscreen = () => {
      setState((prev) => ({
        ...prev,
        fullscreen: document.fullscreenElement === playerRef.current,
      }))
    }
    document.addEventListener("fullscreenchange", onFullscreen)
    return () => document.removeEventListener("fullscreenchange", onFullscreen)
  }, [])

  const togglePlay = React.useCallback(() => {
    const video = videoRef.current
    if (!video || state.error) return
    if (video.paused) {
      void video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [state.error])

  const seekTo = React.useCallback((time: number) => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = time
    setState((prev) => ({ ...prev, currentTime: time }))
  }, [])

  const seekBy = React.useCallback(
    (delta: number) => {
      const video = videoRef.current
      if (!video) return
      const next = Math.max(0, Math.min(video.duration || 0, video.currentTime + delta))
      seekTo(next)
    },
    [seekTo]
  )

  const setVolume = React.useCallback((volume: number) => {
    const video = videoRef.current
    const next = Math.max(0, Math.min(1, volume))
    if (video) {
      video.volume = next
      if (next > 0 && video.muted) video.muted = false
      if (next === 0) video.muted = true
    }
    setState((prev) => ({
      ...prev,
      volume: next,
      muted: next === 0 ? true : prev.muted,
    }))
  }, [])

  const toggleMute = React.useCallback(() => {
    const video = videoRef.current
    if (!video) return
    const nextMuted = !video.muted
    video.muted = nextMuted
    if (!nextMuted && video.volume === 0) {
      video.volume = 0.25
      setState((prev) => ({ ...prev, volume: 0.25, muted: false }))
    } else {
      setState((prev) => ({ ...prev, muted: nextMuted, volume: nextMuted ? prev.volume : video.volume || 1 }))
    }
  }, [])

  const toggleFullscreen = React.useCallback(() => {
    const player = playerRef.current
    if (!player) return
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {})
    } else if (player.requestFullscreen) {
      void player.requestFullscreen().catch(() => {})
    }
  }, [])

  const toggleCaptions = React.useCallback(() => {
    const video = videoRef.current
    setState((prev) => {
      const next = !prev.captionsOn
      if (video && video.textTracks.length > 0) {
        for (let index = 0; index < video.textTracks.length; index += 1) {
          const track = video.textTracks[index]
          track.mode = next && index === 0 ? "showing" : "disabled"
        }
      }
      return { ...prev, captionsOn: next }
    })
  }, [])

  const handlers = React.useMemo(
    () => ({
      onPlay: () => setState((prev) => ({ ...prev, playing: true, started: true, ended: false })),
      onPause: () =>
        setState((prev) => ({
          ...prev,
          playing: false,
          ended: Boolean(videoRef.current?.ended),
        })),
      onTimeUpdate: () =>
        setState((prev) => ({
          ...prev,
          currentTime: videoRef.current?.currentTime ?? prev.currentTime,
        })),
      onLoadedMetadata: () =>
        setState((prev) => ({
          ...prev,
          duration: videoRef.current?.duration ?? prev.duration,
          muted: videoRef.current?.muted ?? prev.muted,
          volume: videoRef.current?.volume ?? prev.volume,
        })),
      onDurationChange: () =>
        setState((prev) => ({
          ...prev,
          duration: videoRef.current?.duration ?? prev.duration,
        })),
      onVolumeChange: () =>
        setState((prev) => ({
          ...prev,
          muted: videoRef.current?.muted ?? prev.muted,
          volume: videoRef.current?.volume ?? prev.volume,
        })),
      onEnded: () => setState((prev) => ({ ...prev, playing: false, ended: true })),
      onWaiting: () => setState((prev) => ({ ...prev, buffering: true })),
      onCanPlay: () => setState((prev) => ({ ...prev, buffering: false })),
      onError: () => setState((prev) => ({ ...prev, error: true, playing: false })),
    }),
    []
  )

  const contextValue = React.useMemo(
    () => ({
      ...state,
      videoRef,
      playerRef,
      togglePlay,
      seekTo,
      seekBy,
      setVolume,
      toggleMute,
      toggleFullscreen,
      toggleCaptions,
      handlers,
    }),
    [
      state,
      togglePlay,
      seekTo,
      seekBy,
      setVolume,
      toggleMute,
      toggleFullscreen,
      toggleCaptions,
      handlers,
    ]
  )

  return (
    <VideoContext.Provider value={contextValue}>
      <div
        ref={playerRef}
        aria-label={props["aria-label"]}
        data-slot="video-player"
        data-component-item="video-player"
        data-paused={!state.playing && !state.ended ? "" : undefined}
        data-playing={state.playing ? "" : undefined}
        data-started={state.started ? "" : undefined}
        data-ended={state.ended ? "" : undefined}
        data-muted={state.muted ? "" : undefined}
        data-fullscreen={state.fullscreen ? "" : undefined}
        data-captions={state.captionsOn ? "" : undefined}
        data-buffering={state.buffering ? "" : undefined}
        data-error={state.error ? "" : undefined}
        data-fast={state.fast ? "" : undefined}
        role="group"
        tabIndex={0}
        className={cn(
          "group/video relative flex min-w-0 flex-col gap-1 rounded-(--video-radius) outline-hidden focus-visible:not-data-pointer:shadow-focus-ring forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 data-fullscreen:size-full data-fullscreen:gap-0 data-fullscreen:rounded-none data-fullscreen:bg-(--black-a16) data-fullscreen:p-0 data-fullscreen:[--video-radius:0px] data-fullscreen:data-idle:cursor-none",
          className
        )}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (event.defaultPrevented) return
          const target = event.target as HTMLElement
          if (
            target.closest(
              "button, input, textarea, select, a, [role=slider]"
            )
          ) {
            return
          }
          const key = event.key
          if (key === " " || key === "k" || key === "K") {
            event.preventDefault()
            togglePlay()
          } else if (key === "j" || key === "J") {
            event.preventDefault()
            seekBy(-10)
          } else if (key === "l" || key === "L") {
            event.preventDefault()
            seekBy(10)
          } else if (key === "ArrowLeft") {
            event.preventDefault()
            seekBy(-5)
          } else if (key === "ArrowRight") {
            event.preventDefault()
            seekBy(5)
          } else if (key === "ArrowUp" || key === "+") {
            event.preventDefault()
            setVolume(state.volume + 0.05)
          } else if (key === "ArrowDown" || key === "-") {
            event.preventDefault()
            setVolume(state.volume - 0.05)
          } else if (key === "m" || key === "M") {
            event.preventDefault()
            toggleMute()
          } else if (key === "f" || key === "F") {
            event.preventDefault()
            toggleFullscreen()
          } else if (key === "c" || key === "C") {
            event.preventDefault()
            toggleCaptions()
          } else if (key === "Home") {
            event.preventDefault()
            seekTo(0)
          } else if (key === "End") {
            event.preventDefault()
            seekTo(state.duration)
          } else if (/^[0-9]$/.test(key)) {
            event.preventDefault()
            seekTo((Number(key) / 10) * state.duration)
          }
        }}
      >
        {children}
      </div>
    </VideoContext.Provider>
  )
}

function VideoViewport({
  className,
  aspectRatio,
  children,
  ...props
}: React.ComponentProps<"div"> & { aspectRatio?: VideoAspectRatio }) {
  return (
    <div
      data-slot="video-viewport"
      data-component-item="video-viewport"
      style={{ "--video-aspect": aspectValue(aspectRatio) } as React.CSSProperties}
      className={cn(
        "relative isolate aspect-(--video-aspect) w-full min-w-0 rounded-(--video-radius) bg-surface-main-surface-sunken-2 [print-color-adjust:exact] after:pointer-events-none after:absolute after:inset-0 after:rounded-(--video-radius) after:shadow-weak after:content-[''] forced-colors:border",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function VideoMedia({
  className,
  src,
  poster,
  preload,
  muted,
  loop,
  crossOrigin,
  autoPlay = false,
  children,
  ...props
}: Omit<React.ComponentProps<"video">, "controls"> & {
  autoPlay?: boolean
}) {
  const ctx = useVideo()
  const localRef = React.useRef<HTMLVideoElement | null>(null)
  const [metadataReady, setMetadataReady] = React.useState(false)

  React.useEffect(() => {
    if (!poster || preload !== undefined || metadataReady) return
    if (typeof IntersectionObserver === "undefined") {
      setMetadataReady(true)
      return
    }
    const node = localRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setMetadataReady(true)
        observer.disconnect()
      },
      { rootMargin: "200px" }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [poster, preload, metadataReady])

  React.useEffect(() => {
    ctx.videoRef.current = localRef.current
    return () => {
      ctx.videoRef.current = null
    }
  }, [ctx.videoRef])

  React.useEffect(() => {
    const video = localRef.current
    if (!video) return
    if (autoPlay) {
      const reduced =
        typeof matchMedia === "function" &&
        matchMedia("(prefers-reduced-motion: reduce)").matches
      if (!reduced) {
        void video.play().catch(() => {})
      }
    }
  }, [autoPlay])

  return (
    <video
      ref={localRef}
      data-slot="video-media"
      data-component-item="video-media"
      src={src}
      poster={poster}
      preload={
        preload ??
        (poster ? (metadataReady ? "metadata" : "none") : "metadata")
      }
      muted={muted}
      loop={loop}
      crossOrigin={crossOrigin}
      playsInline
      tabIndex={-1}
      className={cn(
        "block size-full rounded-(--video-radius) object-contain outline-hidden [print-color-adjust:exact] forced-colors:outline-0",
        className
      )}
      onPlay={ctx.handlers.onPlay}
      onPause={ctx.handlers.onPause}
      onTimeUpdate={ctx.handlers.onTimeUpdate}
      onLoadedMetadata={ctx.handlers.onLoadedMetadata}
      onDurationChange={ctx.handlers.onDurationChange}
      onVolumeChange={ctx.handlers.onVolumeChange}
      onEnded={ctx.handlers.onEnded}
      onWaiting={ctx.handlers.onWaiting}
      onCanPlay={ctx.handlers.onCanPlay}
      onError={ctx.handlers.onError}
      onClick={(event) => {
        props.onClick?.(event)
        if (event.defaultPrevented) return
        ctx.togglePlay()
      }}
      onDoubleClick={(event) => {
        props.onDoubleClick?.(event)
        if (event.defaultPrevented) return
        ctx.toggleFullscreen()
      }}
      {...props}
    >
      {children}
    </video>
  )
}

function VideoOverlay({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useVideo()
  const hidden = ctx.started && !ctx.ended && ctx.playing
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center justify-center group-data-started/video:[:where([class~='group/video']):has([data-component-item=video-controls])_&]:not-data-ended:hidden",
        hidden && "hidden"
      )}
    >
      <button
        data-slot="video-overlay"
        data-component-item="video-overlay"
        data-playing={ctx.playing ? "" : undefined}
        tabIndex={0}
        type="button"
        className={cn(
          circleButtonClass,
          "data-playing:opacity-0 data-playing:group-hover/video:group-data-active/video:opacity-100 data-playing:focus-visible:opacity-100",
          className
        )}
        onClick={(event) => {
          onClick?.(event)
          if (event.defaultPrevented) return
          ctx.togglePlay()
        }}
        {...props}
      >
        {children}
      </button>
    </div>
  )
}

function VideoControls({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="video-controls"
      data-component-item="video-controls"
      dir="ltr"
      className={cn(
        "@container flex h-8 min-w-0 shrink-0 items-center gap-3 px-2 py-1.5 transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none print:hidden group-data-fullscreen/video:absolute group-data-fullscreen/video:inset-x-0 group-data-fullscreen/video:bottom-0 group-data-fullscreen/video:z-10 group-data-fullscreen/video:h-auto group-data-fullscreen/video:bg-linear-to-t group-data-fullscreen/video:from-(--black-a12) group-data-fullscreen/video:to-transparent group-data-fullscreen/video:px-5 group-data-fullscreen/video:pt-16 group-data-fullscreen/video:pb-4 group-data-fullscreen/video:[--icon-main-base:var(--white-a16)] group-data-fullscreen/video:[--icon-main-weak:var(--white-a14)] group-data-fullscreen/video:[--stroke-main-base:var(--white-a8)] group-data-fullscreen/video:[--stroke-main-strong:var(--white-a12)] group-data-fullscreen/video:[--surface-hover-base:var(--white-a4)] group-data-fullscreen/video:[--text-main-weak:var(--white-a14)]",
        className
      )}
      {...props}
    />
  )
}

function VideoLabel({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span className={cn("sr-only select-none", className)} {...props} />
  )
}

function VideoPlay({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useVideo()
  return (
    <button
      data-slot="video-play"
      data-component-item="video-play"
      data-variant="ghost"
      tabIndex={0}
      type="button"
      className={cn(controlButtonBase, controlIconButton, className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        ctx.togglePlay()
      }}
      {...props}
    >
      <span data-component-item="button-label" className="px-1">
        {children}
      </span>
    </button>
  )
}

const VIDEO_WHEN_VALUES = [
  "paused",
  "playing",
  "ended",
  "muted",
  "unmuted",
  "fullscreen",
  "windowed",
  "captions-on",
  "captions-off",
  "live",
  "error",
  "fast",
] as const

type VideoWhen = (typeof VIDEO_WHEN_VALUES)[number]

function VideoShow({
  when,
  children,
}: {
  when: VideoWhen
  children?: React.ReactNode
}) {
  const ctx = useVideo()
  const matches: Record<VideoWhen, boolean> = {
    paused: !ctx.playing && !ctx.ended,
    playing: ctx.playing,
    ended: ctx.ended,
    muted: ctx.muted,
    unmuted: !ctx.muted,
    fullscreen: ctx.fullscreen,
    windowed: !ctx.fullscreen,
    "captions-on": ctx.captionsOn,
    "captions-off": !ctx.captionsOn,
    live: false,
    error: ctx.error,
    fast: ctx.fast,
  }
  return matches[when] ? <>{children}</> : null
}

function VideoTime({
  className,
  type = "current",
  spoken = false,
  ...props
}: React.ComponentProps<"span"> & {
  type?: "current" | "duration" | "remaining"
  spoken?: boolean
}) {
  const ctx = useVideo()
  const duration = Number.isFinite(ctx.duration) ? ctx.duration : 0
  let value = ctx.currentTime
  if (type === "duration") value = duration > 0 ? duration : 0
  if (type === "remaining") value = Math.max(0, duration - ctx.currentTime)
  const text =
    spoken && value > 0
      ? formatSpoken(value)
      : formatTime(duration >= 3600 ? value : value)
  return (
    <span
      data-slot="video-time"
      data-component-item="video-time"
      className={cn(
        "shrink-0 font-mono text-13-mono whitespace-nowrap text-text-main-weak tabular-nums group-data-error/video:text-text-main-strong group-data-error/video:opacity-65",
        spoken && "sr-only",
        className
      )}
      {...props}
    >
      {text}
    </span>
  )
}

const timelineSliderClass =
  "group/slider relative flex h-5 min-w-0 flex-1 cursor-interactive touch-none items-center select-none group-data-error/video:opacity-50 data-disabled:cursor-default before:absolute before:-inset-x-1 before:-inset-y-1.5 before:content-['']"

function VideoTimeline({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const ctx = useVideo()
  const [dragging, setDragging] = React.useState(false)
  const [pointing, setPointing] = React.useState<number | null>(null)
  const disabled = !(ctx.duration > 0)
  const percent = ctx.duration > 0 ? (ctx.currentTime / ctx.duration) * 100 : 0
  const pointer = pointing ?? percent

  const updateFromEvent = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    ctx.seekTo(ratio * ctx.duration)
    return ratio
  }

  return (
    <div
      data-slot="video-timeline"
      data-component-item="video-timeline"
      data-disabled={disabled ? "" : undefined}
      data-orientation="horizontal"
      data-dragging={dragging ? "" : undefined}
      data-pointing={pointing !== null ? "" : undefined}
      dir="ltr"
      style={
        {
          "--media-slider-fill": `${percent.toFixed(3)}%`,
          "--media-slider-pointer": `${pointer.toFixed(3)}%`,
          "--media-slider-buffer": "0.000%",
          touchAction: "none",
          userSelect: "none",
        } as React.CSSProperties
      }
      className={cn(timelineSliderClass, className)}
      onPointerDown={(event) => {
        if (disabled) return
        event.currentTarget.setPointerCapture?.(event.pointerId)
        setDragging(true)
        updateFromEvent(event)
      }}
      onPointerMove={(event) => {
        if (disabled) return
        if (dragging) {
          updateFromEvent(event)
        } else {
          const rect = event.currentTarget.getBoundingClientRect()
          const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
          setPointing(ratio * 100)
        }
      }}
      onPointerUp={(event) => {
        if (disabled) return
        setDragging(false)
        event.currentTarget.releasePointerCapture?.(event.pointerId)
      }}
      onPointerLeave={() => setPointing(null)}
      {...props}
    >
      {children}
    </div>
  )
}

function VideoTrack({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const ctx = useVideo()
  const disabled = !(ctx.duration > 0)
  return (
    <div
      data-slot="video-track"
      data-component-item="video-track"
      data-disabled={disabled ? "" : undefined}
      data-orientation="horizontal"
      className={cn(
        "relative h-1 w-full overflow-clip rounded-full bg-stroke-main-base transition-[height] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] [print-color-adjust:exact] group-data-interactive/slider:h-1.5 group-data-[orientation=vertical]/slider:h-full group-data-[orientation=vertical]/slider:w-1 group-data-[orientation=vertical]/slider:transition-[width] group-data-[orientation=vertical]/slider:group-data-interactive/slider:w-1.5 motion-reduce:transition-none! forced-colors:bg-[GrayText] [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-stroke-main-strong",
        className
      )}
      {...props}
    />
  )
}

function VideoPointer({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const ctx = useVideo()
  const disabled = !(ctx.duration > 0)
  return (
    <div
      data-slot="video-pointer"
      data-component-item="video-pointer"
      data-disabled={disabled ? "" : undefined}
      data-orientation="horizontal"
      className={cn(
        "absolute inset-y-0 start-0 w-(--media-slider-pointer) bg-stroke-main-strong opacity-0 [print-color-adjust:exact] group-data-dragging/slider:opacity-0 group-data-pointing/slider:opacity-100 group-data-[orientation=vertical]/slider:top-auto group-data-[orientation=vertical]/slider:h-(--media-slider-pointer) group-data-[orientation=vertical]/slider:w-full forced-colors:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

function VideoFill({ className, ...props }: React.ComponentProps<"div">) {
  const ctx = useVideo()
  const disabled = !(ctx.duration > 0)
  return (
    <div
      data-slot="video-fill"
      data-component-item="video-fill"
      data-disabled={disabled ? "" : undefined}
      data-orientation="horizontal"
      className={cn(
        "absolute inset-y-0 start-0 w-(--media-slider-fill) bg-icon-main-base [print-color-adjust:exact] group-data-interactive/slider:transition-none! group-data-playing/video:transition-[width] group-data-playing/video:duration-250 group-data-playing/video:ease-linear group-data-seeking/slider:transition-none! group-data-[orientation=vertical]/slider:top-auto group-data-[orientation=vertical]/slider:h-(--media-slider-fill) group-data-[orientation=vertical]/slider:w-full motion-reduce:transition-none! forced-colors:bg-[Highlight]",
        className
      )}
      {...props}
    />
  )
}

const thumbClass =
  "absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full outline-hidden focus-visible:shadow-focus-ring group-data-[orientation=vertical]/slider:inset-x-auto group-data-[orientation=vertical]/slider:inset-y-0 group-data-[orientation=vertical]/slider:start-1/2 group-data-[orientation=vertical]/slider:top-0 group-data-[orientation=vertical]/slider:h-auto group-data-[orientation=vertical]/slider:w-1 group-data-[orientation=vertical]/slider:-translate-x-1/2 group-data-[orientation=vertical]/slider:translate-y-0 group-data-[orientation=vertical]/slider:after:start-1/2 group-data-[orientation=vertical]/slider:after:top-auto group-data-[orientation=vertical]/slider:after:bottom-(--media-slider-fill) group-data-[orientation=vertical]/slider:after:h-1 group-data-[orientation=vertical]/slider:after:w-3 group-data-[orientation=vertical]/slider:after:translate-y-1/2 after:pointer-events-none after:absolute after:start-(--media-slider-fill) after:top-1/2 after:h-3 after:w-1 after:-translate-1/2 after:scale-0 after:rounded-full after:bg-icon-main-base after:shadow-weak after:transition-transform after:duration-150 after:ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] after:[print-color-adjust:exact] group-data-dragging/slider:after:scale-[1.1667] group-data-interactive/slider:after:scale-100 group-data-interactive/slider:after:transition-transform! motion-reduce:after:transition-none! forced-colors:after:bg-[Highlight] forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"

function VideoThumb({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const ctx = useVideo()
  const disabled = !(ctx.duration > 0)
  return (
    <div
      role="slider"
      aria-valuemin={0}
      aria-valuemax={ctx.duration}
      aria-valuenow={ctx.currentTime}
      aria-valuetext={`${formatTime(ctx.currentTime)} of ${formatTime(ctx.duration)}`}
      aria-disabled={disabled || undefined}
      aria-orientation="horizontal"
      data-slot="video-thumb"
      data-component-item="video-thumb"
      data-disabled={disabled ? "" : undefined}
      data-orientation="horizontal"
      tabIndex={0}
      className={cn(thumbClass, className)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
          event.preventDefault()
          ctx.seekBy(-5)
        } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
          event.preventDefault()
          ctx.seekBy(5)
        } else if (event.key === "Home") {
          event.preventDefault()
          ctx.seekTo(0)
        } else if (event.key === "End") {
          event.preventDefault()
          ctx.seekTo(ctx.duration)
        }
      }}
      {...props}
    >
      <span className="sr-only select-none">{children}</span>
    </div>
  )
}

function VideoValueText({ children }: { children?: React.ReactNode }) {
  return (
    <span hidden className="select-none">
      {children}
    </span>
  )
}

function VideoMute({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useVideo()
  return (
    <button
      data-slot="video-mute"
      data-component-item="video-mute"
      data-variant="ghost"
      tabIndex={0}
      type="button"
      className={cn(controlButtonBase, controlIconButton, className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        ctx.toggleMute()
      }}
      {...props}
    >
      <span data-component-item="button-label" className="px-1">
        {children}
      </span>
    </button>
  )
}

function VideoFullscreen({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useVideo()
  if (typeof document !== "undefined" && document.fullscreenEnabled === false) {
    return null
  }
  return (
    <button
      data-slot="video-fullscreen"
      data-component-item="video-fullscreen"
      data-variant="ghost"
      tabIndex={0}
      type="button"
      className={cn(controlButtonBase, controlIconButton, className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        ctx.toggleFullscreen()
      }}
      {...props}
    >
      <span data-component-item="button-label" className="px-1">
        {children}
      </span>
    </button>
  )
}

function VideoCaptions({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useVideo()
  return (
    <button
      data-slot="video-captions"
      data-component-item="video-captions"
      data-variant="ghost"
      aria-pressed={ctx.captionsOn}
      tabIndex={0}
      type="button"
      className={cn(controlButtonBase, controlIconButton, className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        ctx.toggleCaptions()
      }}
      {...props}
    >
      <span data-component-item="button-label" className="px-1">
        {children}
      </span>
    </button>
  )
}

function VideoVolumeGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="video-volume-group"
      data-component-item="video-volume-group"
      className={cn("group/volume relative flex shrink-0 items-center", className)}
      {...props}
    />
  )
}

function VideoVolumePopup({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="video-volume-popup"
      data-component-item="video-volume-popup"
      className={cn(
        "invisible absolute inset-x-0 bottom-full z-20 flex justify-center pb-2 opacity-0 transition-[opacity,visibility] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover/volume:visible group-hover/volume:opacity-100 [:where([class~='group/volume']):has(:focus-visible)_&]:visible [:where([class~='group/volume']):has(:focus-visible)_&]:opacity-100 [:where([class~='group/volume']):has([data-dragging])_&]:visible [:where([class~='group/volume']):has([data-dragging])_&]:opacity-100",
        className
      )}
      {...props}
    >
      <div className="flex rounded-box-6 bg-surface-main-surface-3 px-1 py-2 shadow-strong [--stroke-main-base:var(--stroke-main-strong)] group-data-fullscreen/video:bg-(--black-a12) group-data-fullscreen/video:shadow-none group-data-fullscreen/video:[--stroke-main-base:var(--white-a8)] forced-colors:border">
        {children}
      </div>
    </div>
  )
}

function VideoVolume({
  className,
  orientation = "horizontal",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical"
}) {
  const ctx = useVideo()
  const [dragging, setDragging] = React.useState(false)
  const percent = Math.max(0, Math.min(100, ctx.volume * 100))

  const update = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    let ratio: number
    if (orientation === "vertical") {
      ratio = 1 - (event.clientY - rect.top) / rect.height
    } else {
      ratio = (event.clientX - rect.left) / rect.width
    }
    ctx.setVolume(Math.max(0, Math.min(1, ratio)))
  }

  return (
    <div
      data-slot="video-volume"
      data-component-item="video-volume"
      data-orientation={orientation}
      data-dragging={dragging ? "" : undefined}
      style={
        {
          "--media-slider-fill": `${percent.toFixed(3)}%`,
          "--media-slider-pointer": `${percent.toFixed(3)}%`,
          "--media-slider-buffer": "0.000%",
          touchAction: "none",
          userSelect: "none",
        } as React.CSSProperties
      }
      className={cn(
        "group/slider relative flex cursor-interactive touch-none items-center select-none",
        orientation === "vertical"
          ? "h-20 w-5 justify-center"
          : "h-5 min-w-0 flex-1",
        className
      )}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture?.(event.pointerId)
        setDragging(true)
        update(event)
      }}
      onPointerMove={(event) => {
        if (dragging) update(event)
      }}
      onPointerUp={(event) => {
        setDragging(false)
        event.currentTarget.releasePointerCapture?.(event.pointerId)
      }}
      {...props}
    >
      {children}
    </div>
  )
}

function VideoError({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const ctx = useVideo()
  if (!ctx.error) return null
  return (
    <div
      role="status"
      data-slot="video-error"
      data-component-item="video-error"
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-surface-main-surface-sunken-2/80 p-4 text-center text-13-regular text-text-main-strong",
        className
      )}
      {...props}
    />
  )
}

function VideoCaption({
  className,
  dir,
  ...props
}: React.ComponentProps<"figcaption">) {
  return (
    <figcaption
      data-slot="video-caption"
      data-component-item="video-caption"
      dir={dir ?? "auto"}
      className={cn(videoCaptionClass, className)}
      {...props}
    />
  )
}

/* VideoLoop */

type VideoLoopContextValue = {
  playing: boolean
  setPlaying: React.Dispatch<React.SetStateAction<boolean>>
  videoRef: React.RefObject<HTMLVideoElement | null>
  playerRef: React.RefObject<HTMLDivElement | null>
  userPausedRef: React.RefObject<boolean>
}

const VideoLoopContext = React.createContext<VideoLoopContextValue | null>(null)

function useVideoLoop() {
  const value = React.useContext(VideoLoopContext)
  if (!value) throw new Error("VideoLoop parts must be rendered inside VideoLoop")
  return value
}

function VideoLoop({
  className,
  children,
  ...props
}: React.ComponentProps<"figure">) {
  return (
    <figure
      data-slot="video-loop"
      data-component-item="video-loop"
      data-component="video-loop"
      className={cn(
        "m-0 flex min-w-0 flex-col gap-1 rounded-box-10 bg-surface-main-surface-sunken-1 p-1 [--video-loop-radius:calc(var(--corner-box-10)-4px)] [print-color-adjust:exact] print:break-inside-avoid forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0",
        className
      )}
      {...props}
    >
      {children}
    </figure>
  )
}

function VideoLoopPlayer({
  className,
  aspectRatio,
  children,
  ...props
}: React.ComponentProps<"div"> & { aspectRatio?: VideoAspectRatio }) {
  const [playing, setPlaying] = React.useState(false)
  const videoRef = React.useRef<HTMLVideoElement | null>(null)
  const playerRef = React.useRef<HTMLDivElement | null>(null)
  const userPausedRef = React.useRef(false)

  React.useEffect(() => {
    const node = playerRef.current
    if (!node || typeof IntersectionObserver === "undefined") return
    const reduced =
      typeof matchMedia === "function" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = videoRef.current
          if (!video) continue
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            if (!userPausedRef.current) void video.play().catch(() => {})
          } else {
            video.pause()
          }
        }
      },
      { threshold: [0, 0.5] }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <VideoLoopContext.Provider
      value={{ playing, setPlaying, videoRef, playerRef, userPausedRef }}
    >
      <div
        ref={playerRef}
        data-slot="video-loop-player"
        data-component-item="video-loop-player"
        data-paused={playing ? undefined : ""}
        data-playing={playing ? "" : undefined}
        style={
          { "--video-loop-aspect": aspectValue(aspectRatio) } as React.CSSProperties
        }
        className={cn(
          "group/video-loop relative isolate aspect-(--video-loop-aspect) w-full min-w-0 rounded-(--video-loop-radius) bg-surface-main-surface-sunken-2 [print-color-adjust:exact] after:pointer-events-none after:absolute after:inset-0 after:rounded-(--video-loop-radius) after:shadow-weak after:content-[''] forced-colors:border",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </VideoLoopContext.Provider>
  )
}

function VideoLoopMedia({
  className,
  src,
  poster,
  preload,
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"video">, "autoPlay" | "controls" | "loop" | "muted" | "playsInline">) {
  const ctx = useVideoLoop()
  const localRef = React.useRef<HTMLVideoElement | null>(null)
  React.useEffect(() => {
    ctx.videoRef.current = localRef.current
    return () => {
      ctx.videoRef.current = null
    }
  }, [ctx.videoRef])
  return (
    <video
      ref={localRef}
      aria-label={ariaLabel}
      data-slot="video-loop-media"
      data-component-item="video-loop-media"
      disablePictureInPicture
      disableRemotePlayback
      loop
      muted
      playsInline
      poster={poster}
      preload={preload ?? "metadata"}
      src={src}
      tabIndex={-1}
      className={cn(
        "block size-full rounded-(--video-loop-radius) object-contain [print-color-adjust:exact]",
        className
      )}
      onPlay={() => ctx.setPlaying(true)}
      onPause={() => ctx.setPlaying(false)}
      onClick={() => {
        const video = localRef.current
        if (!video) return
        if (video.paused) {
          ctx.userPausedRef.current = false
          void video.play().catch(() => {})
        } else {
          ctx.userPausedRef.current = true
          video.pause()
        }
      }}
      {...props}
    />
  )
}

function VideoLoopToggle({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useVideoLoop()
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
      <button
        data-slot="video-loop-toggle"
        data-component-item="video-loop-toggle"
        data-playing={ctx.playing ? "" : undefined}
        type="button"
        className={cn(
          circleButtonClass,
          "data-playing:opacity-0 data-playing:group-hover/video-loop:opacity-100 data-playing:focus-visible:opacity-100",
          className
        )}
        onClick={() => {
          const video = ctx.videoRef.current
          if (!video) return
          if (video.paused) {
            ctx.userPausedRef.current = false
            void video.play().catch(() => {})
          } else {
            ctx.userPausedRef.current = true
            video.pause()
          }
        }}
        {...props}
      >
        {children}
      </button>
    </div>
  )
}

function VideoLoopShow({
  when,
  children,
}: {
  when: "playing" | "paused"
  children?: React.ReactNode
}) {
  const ctx = useVideoLoop()
  const matches = when === "playing" ? ctx.playing : !ctx.playing
  return matches ? <>{children}</> : null
}

function VideoLoopLabel({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("sr-only select-none", className)} {...props} />
}

function VideoLoopCaption({
  className,
  dir,
  ...props
}: React.ComponentProps<"figcaption">) {
  return (
    <figcaption
      data-slot="video-loop-caption"
      data-component-item="video-loop-caption"
      dir={dir ?? "auto"}
      className={cn(videoCaptionClass, className)}
      {...props}
    />
  )
}

/* VideoEmbed */

export type ParsedVideoUrl = {
  provider: "youtube" | "vimeo" | "loom"
  id: string
  params: Record<string, string>
  isShort?: boolean
}

export function parseVideoUrl(src: string): ParsedVideoUrl | null {
  if (!src) return null
  let url: URL
  try {
    url = new URL(src)
  } catch {
    return null
  }
  const host = url.hostname.replace(/^www\./, "").toLowerCase()
  const params: Record<string, string> = {}
  url.searchParams.forEach((value, key) => {
    if (key === "autoplay" || key === "controls") return
    params[key] = value
  })

  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0]
    if (!id) return null
    return { provider: "youtube", id, params }
  }
  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    const shorts = url.pathname.match(/\/shorts\/([\w-]+)/)
    if (shorts) return { provider: "youtube", id: shorts[1], params, isShort: true }
    const embed = url.pathname.match(/\/(?:embed|live)\/([\w-]+)/)
    if (embed) return { provider: "youtube", id: embed[1], params }
    const v = url.searchParams.get("v")
    if (v) {
      delete params.v
      return { provider: "youtube", id: v, params }
    }
    return null
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const match =
      url.pathname.match(/\/video\/(\d+)/) ?? url.pathname.match(/^\/(\d+)/)
    if (!match) return null
    return { provider: "vimeo", id: match[1], params }
  }
  if (host === "loom.com") {
    const match = url.pathname.match(/\/(?:share|embed)\/([A-Za-z0-9]+)/)
    if (!match) return null
    return { provider: "loom", id: match[1], params }
  }
  return null
}

export function embedUrl(parsed: ParsedVideoUrl): string {
  const params = new URLSearchParams(parsed.params)
  params.set("autoplay", "1")
  if (parsed.provider === "youtube") {
    params.set("rel", "0")
    return `https://www.youtube-nocookie.com/embed/${parsed.id}?${params.toString()}`
  }
  if (parsed.provider === "vimeo") {
    return `https://player.vimeo.com/video/${parsed.id}?${params.toString()}`
  }
  return `https://www.loom.com/embed/${parsed.id}?${params.toString()}`
}

type VideoEmbedContextValue = {
  parsed: ParsedVideoUrl | null
  activated: boolean
  setActivated: React.Dispatch<React.SetStateAction<boolean>>
  iframeRef: React.RefObject<HTMLIFrameElement | null>
}

const VideoEmbedContext = React.createContext<VideoEmbedContextValue | null>(null)

function useVideoEmbed() {
  const value = React.useContext(VideoEmbedContext)
  if (!value) throw new Error("VideoEmbed parts must be rendered inside VideoEmbed")
  return value
}

function VideoEmbed({
  className,
  children,
  ...props
}: React.ComponentProps<"figure">) {
  return (
    <figure
      data-slot="video-embed"
      data-component-item="video-embed"
      data-component="video-embed"
      className={cn(
        "m-0 flex min-w-0 flex-col gap-1 rounded-box-10 bg-surface-main-surface-sunken-1 p-1 [--video-embed-radius:calc(var(--corner-box-10)-4px)] [print-color-adjust:exact] print:break-inside-avoid forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0",
        className
      )}
      {...props}
    >
      {children}
    </figure>
  )
}

function VideoEmbedPlayer({
  className,
  src,
  title,
  aspectRatio,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  src: string
  title: string
  aspectRatio?: VideoAspectRatio
}) {
  const parsed = React.useMemo(() => parseVideoUrl(src), [src])
  const [activated, setActivated] = React.useState(false)
  const iframeRef = React.useRef<HTMLIFrameElement | null>(null)
  const aspect = aspectRatio ?? (parsed?.isShort ? "9/16" : "16/9")

  return (
    <VideoEmbedContext.Provider value={{ parsed, activated, setActivated, iframeRef }}>
      <div
        data-slot="video-embed-player"
        data-component-item="video-embed-player"
        data-provider={parsed?.provider}
        data-activated={activated ? "" : undefined}
        style={
          { "--video-embed-aspect": aspectValue(aspect) } as React.CSSProperties
        }
        className={cn(
          "relative isolate aspect-(--video-embed-aspect) w-full min-w-0 overflow-clip rounded-(--video-embed-radius) bg-surface-main-surface-sunken-2 [--video-embed-aspect:16/9] [print-color-adjust:exact] forced-colors:border shadow-weak-no-inset not-data-activated:after:pointer-events-none not-data-activated:after:absolute not-data-activated:after:inset-0 not-data-activated:after:rounded-(--video-embed-radius) not-data-activated:after:shadow-weak not-data-activated:after:content-[''] cursor-interactive",
          className
        )}
        {...props}
      >
        {activated && parsed ? (
          <iframe
            ref={iframeRef}
            data-slot="video-embed"
            data-component-item="video-embed-iframe"
            data-provider={parsed.provider}
            src={embedUrl(parsed)}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          children
        )}
      </div>
    </VideoEmbedContext.Provider>
  )
}

function VideoEmbedPoster({
  className,
  src,
  ...props
}: React.ComponentProps<"img">) {
  const ctx = useVideoEmbed()
  let resolved = src
  if (!resolved && ctx.parsed?.provider === "youtube") {
    resolved = `https://i.ytimg.com/vi/${ctx.parsed.id}/maxresdefault.jpg`
  }
  if (!resolved) return null
  return (
    <img
      alt=""
      data-slot="video-embed-poster"
      data-component-item="video-embed-poster"
      decoding="async"
      fetchPriority="low"
      loading="lazy"
      referrerPolicy="no-referrer"
      src={resolved}
      className={cn(
        "pointer-events-none absolute inset-0 size-full object-cover",
        className
      )}
      {...props}
    />
  )
}

function VideoEmbedPlay({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useVideoEmbed()
  if (!ctx.parsed) return null
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <button
        data-slot="video-embed-play"
        data-component-item="video-embed-play"
        tabIndex={0}
        type="button"
        className={cn(circleButtonClass, className)}
        onClick={() => {
          ctx.setActivated(true)
          requestAnimationFrame(() => ctx.iframeRef.current?.focus())
        }}
        {...props}
      >
        {children}
      </button>
    </div>
  )
}

function VideoEmbedLabel({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("sr-only select-none", className)} {...props} />
}

function VideoEmbedError({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const ctx = useVideoEmbed()
  if (ctx.parsed) return null
  return (
    <div
      role="status"
      data-slot="video-embed-error"
      data-component-item="video-embed-error"
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-surface-main-surface-sunken-2 p-4 text-center text-13-regular text-text-main-weak",
        className
      )}
      {...props}
    />
  )
}

function VideoEmbedCaption({
  className,
  dir,
  ...props
}: React.ComponentProps<"figcaption">) {
  return (
    <figcaption
      data-slot="video-embed-caption"
      data-component-item="video-embed-caption"
      dir={dir ?? "auto"}
      className={cn(videoCaptionClass, className)}
      {...props}
    />
  )
}

const VideoNamespace = Object.assign(Video, {
  Root: Video,
  Caption: VideoCaption,
  Captions: VideoCaptions,
  Controls: VideoControls,
  Fill: VideoFill,
  Fullscreen: VideoFullscreen,
  Label: VideoLabel,
  Media: VideoMedia,
  Mute: VideoMute,
  Overlay: VideoOverlay,
  Play: VideoPlay,
  Player: VideoPlayer,
  Pointer: VideoPointer,
  Show: VideoShow,
  Thumb: VideoThumb,
  Time: VideoTime,
  Timeline: VideoTimeline,
  Track: VideoTrack,
  ValueText: VideoValueText,
  Viewport: VideoViewport,
  Volume: VideoVolume,
  VolumeGroup: VideoVolumeGroup,
  VolumePopup: VideoVolumePopup,
})

const VideoEmbedNamespace = Object.assign(VideoEmbed, {
  Root: VideoEmbed,
  Caption: VideoEmbedCaption,
  Error: VideoEmbedError,
  Label: VideoEmbedLabel,
  Play: VideoEmbedPlay,
  Player: VideoEmbedPlayer,
  Poster: VideoEmbedPoster,
})

const VideoLoopNamespace = Object.assign(VideoLoop, {
  Root: VideoLoop,
  Caption: VideoLoopCaption,
  Label: VideoLoopLabel,
  Media: VideoLoopMedia,
  Player: VideoLoopPlayer,
  Show: VideoLoopShow,
  Toggle: VideoLoopToggle,
})

export {
  VideoNamespace as Video,
  VideoCaption,
  VideoCaptions,
  VideoControls,
  VideoError,
  VideoFill,
  VideoFullscreen,
  VideoLabel,
  VideoLoopNamespace as VideoLoop,
  VideoLoopCaption,
  VideoLoopLabel,
  VideoLoopMedia,
  VideoLoopPlayer,
  VideoLoopShow,
  VideoLoopToggle,
  VideoMedia,
  VideoMute,
  VideoOverlay,
  VideoPlay,
  VideoPlayer,
  VideoPointer,
  VideoShow,
  VideoThumb,
  VideoTime,
  VideoTimeline,
  VideoTrack,
  VideoValueText,
  VideoViewport,
  VideoVolume,
  VideoVolumeGroup,
  VideoVolumePopup,
  VideoEmbedNamespace as VideoEmbed,
  VideoEmbedCaption,
  VideoEmbedError,
  VideoEmbedLabel,
  VideoEmbedPlay,
  VideoEmbedPlayer,
  VideoEmbedPoster,
}
