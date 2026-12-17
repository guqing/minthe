"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { cn } from "@/lib/cn"
import { Button, type ButtonProps } from "@/components/ui/button"

type ImageLoadingStatus = "idle" | "loading" | "loaded" | "error"

type AvatarContextValue = {
  loadingStatus: ImageLoadingStatus
  setLoadingStatus: React.Dispatch<React.SetStateAction<ImageLoadingStatus>>
  hasImage: boolean
  setHasImage: React.Dispatch<React.SetStateAction<boolean>>
  pending: boolean
  setPending: React.Dispatch<React.SetStateAction<boolean>>
}

const AvatarContext = React.createContext<AvatarContextValue | null>(null)

export type AvatarSize = 16 | 18 | 20 | 24 | 28 | 32 | 40 | 48
export type AvatarGroupSize = 28 | 32

type LegacyAvatarSize = "xs" | "sm" | "md" | "lg" | "xl"

const LEGACY_SIZE_MAP: Record<LegacyAvatarSize, AvatarSize> = {
  xs: 16,
  sm: 24,
  md: 32,
  lg: 40,
  xl: 48,
}

const SIZE_CONFIG: Record<
  AvatarSize,
  { box: string; radius: string; text: string; svg: string }
> = {
  16: { box: "size-4", radius: "rounded-2", text: "text-[0.625rem]/5", svg: "[&_[data-fallback]_svg]:size-2.5" },
  18: { box: "size-4.5", radius: "rounded-3", text: "text-[0.625rem]/5", svg: "[&_[data-fallback]_svg]:size-2.5" },
  20: { box: "size-5", radius: "rounded-3", text: "text-13-regular", svg: "[&_[data-fallback]_svg]:size-3" },
  24: { box: "size-6", radius: "rounded-3", text: "text-15-regular", svg: "[&_[data-fallback]_svg]:size-3.5" },
  28: { box: "size-7", radius: "rounded-4", text: "text-15-regular", svg: "[&_[data-fallback]_svg]:size-4" },
  32: { box: "size-8", radius: "rounded-4", text: "text-15-regular", svg: "[&_[data-fallback]_svg]:size-4" },
  40: { box: "size-10", radius: "rounded-6", text: "text-[1.125rem]/7", svg: "[&_[data-fallback]_svg]:size-5" },
  48: { box: "size-12", radius: "rounded-8", text: "text-[1.375rem]/8", svg: "[&_[data-fallback]_svg]:size-6" },
}

const ROOT_BASE =
  "relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-stroke-main-base bg-surface-main-surface-sunken-1 text-center align-middle text-icon-main-base select-none [print-color-adjust:exact] forced-colors:border-[CanvasText] [&_[data-fallback]_svg]:shrink-0 [&_[data-fallback]_svg]:text-icon-main-base"

const ROOT_STATES =
  "[&:has(>[data-loading])]:bg-surface-special-gray *:data-fallback:transition-opacity *:data-fallback:duration-150 *:data-fallback:ease-out *:data-seed:transition-opacity *:data-seed:duration-150 *:data-seed:ease-out motion-reduce:*:data-fallback:transition-none motion-reduce:*:data-seed:transition-none [&:has(>[data-loading])>[data-fallback]]:opacity-0 [&:has(>[data-loading])>[data-seed]]:opacity-0"

const SHIMMER_BASE =
  "pointer-events-none absolute inset-y-0 start-0 w-[300%] skeleton-shine bg-size-[16.667%_100%] bg-position-[40%_0] bg-no-repeat transition-opacity duration-150 ease-out motion-reduce:hidden motion-reduce:transition-none rtl:bg-position-[60%_0]"

function hashSeed(seed: string) {
  let hash = 2166136261
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function createSeedPath(seed: string) {
  let state = hashSeed(seed) || 1
  const next = () => {
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    return (state >>> 0) / 4294967296
  }
  const segments: string[] = []
  for (let y = 0; y < 20; y++) {
    let x = 0
    while (x < 20) {
      if (next() < 0.5) {
        x += 1
        continue
      }
      const start = x
      while (x < 20 && next() >= 0.28) x += 1
      const width = x - start
      segments.push(`M${start} ${y}h${width}v1h-${width}`)
    }
  }
  return segments.join("")
}

function resolveSize(size: AvatarSize | LegacyAvatarSize): AvatarSize {
  if (typeof size === "number") return size
  return LEGACY_SIZE_MAP[size] ?? 32
}

export interface AvatarProps
  extends Omit<AvatarPrimitive.Root.Props, "children" | "size"> {
  size: AvatarSize | LegacyAvatarSize
  seed?: string
  children?: React.ReactNode
}

function Avatar({
  className,
  size,
  seed,
  children,
  ...props
}: AvatarProps) {
  const resolvedSize = resolveSize(size)
  const config = SIZE_CONFIG[resolvedSize]
  const [loadingStatus, setLoadingStatus] =
    React.useState<ImageLoadingStatus>("idle")
  const [hasImage, setHasImage] = React.useState(() =>
    React.Children.toArray(children).some(
      (child) => React.isValidElement(child) && child.type === AvatarImage
    )
  )
  const [pending, setPending] = React.useState(false)

  const contextValue = React.useMemo(
    () => ({
      loadingStatus,
      setLoadingStatus,
      hasImage,
      setHasImage,
      pending,
      setPending,
    }),
    [loadingStatus, hasImage, pending]
  )

  const imageLoading =
    hasImage && (pending || loadingStatus === "idle" || loadingStatus === "loading")

  return (
    <AvatarContext.Provider value={contextValue}>
      <AvatarPrimitive.Root
        data-component-item="avatar"
        data-slot="avatar"
        data-size={resolvedSize}
        role={props["aria-label"] ? "img" : undefined}
        className={cn(
          ROOT_BASE,
          config.box,
          config.radius,
          config.text,
          config.svg,
          ROOT_STATES,
          seed &&
            "**:data-fallback:hidden [&:has(>img:not([data-starting-style]))>[data-seed]]:hidden",
          className
        )}
        {...props}
      >
        {seed ? (
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full fill-gray-3 dark:fill-gray-4"
            data-seed=""
            shapeRendering="crispEdges"
            viewBox="0 0 20 20"
          >
            <rect
              className="fill-gray-10 dark:fill-gray-8"
              height="20"
              width="20"
            />
            <path d={createSeedPath(seed)} />
          </svg>
        ) : null}
        {imageLoading ? (
          <span
            aria-hidden="true"
            data-loading=""
            className={cn(
              SHIMMER_BASE,
              "animate-skeleton-shimmer opacity-100 motion-reduce:animate-none rtl:animate-skeleton-shimmer-rtl"
            )}
          />
        ) : null}
        {children}
      </AvatarPrimitive.Root>
    </AvatarContext.Provider>
  )
}

export interface AvatarImageProps extends AvatarPrimitive.Image.Props {
  pending?: boolean
}

function AvatarImage({
  className,
  alt = "",
  pending = false,
  onLoadingStatusChange,
  ...props
}: AvatarImageProps) {
  const context = React.useContext(AvatarContext)
  const setHasImage = context?.setHasImage
  const setPending = context?.setPending

  React.useEffect(() => {
    setHasImage?.(true)
    return () => setHasImage?.(false)
  }, [setHasImage])

  React.useEffect(() => {
    setPending?.(pending)
    return () => setPending?.(false)
  }, [pending, setPending])

  return (
    <AvatarPrimitive.Image
      data-component-item="avatar-image"
      data-slot="avatar-image"
      alt={alt}
      onLoadingStatusChange={(status) => {
        context?.setLoadingStatus(status)
        onLoadingStatusChange?.(status)
      }}
      className={cn(
        "absolute inset-0 size-full object-cover transition-opacity duration-150 ease-out data-starting-style:opacity-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function firstCodePoint(name: string) {
  const chars = Array.from(name.trim())
  if (chars.length === 0) return ""
  return chars[0].toUpperCase()
}

export interface AvatarFallbackProps extends AvatarPrimitive.Fallback.Props {
  name?: string
}

function AvatarFallback({
  className,
  name,
  children,
  ...props
}: AvatarFallbackProps) {
  const content =
    children !== undefined && children !== null
      ? typeof children === "string"
        ? firstCodePoint(children)
        : children
      : name
        ? firstCodePoint(name)
        : null

  return (
    <AvatarPrimitive.Fallback
      aria-hidden="true"
      data-component-item="avatar-fallback"
      data-slot="avatar-fallback"
      data-fallback=""
      className={cn(
        "relative flex size-full items-center justify-center",
        className
      )}
      {...props}
    >
      {content}
    </AvatarPrimitive.Fallback>
  )
}

export interface AvatarGroupProps extends React.ComponentProps<"div"> {
  size: AvatarGroupSize
  max?: number
  overflow: React.ComponentType<{
    hidden: React.ReactNode[]
    size: AvatarGroupSize
  }>
}

function AvatarGroup({
  size,
  max,
  overflow: Overflow,
  className,
  children,
  ...props
}: AvatarGroupProps) {
  const items = React.Children.toArray(children)
  const limit = max === undefined ? items.length : Math.max(0, max)
  const visible = items.slice(0, limit)
  const hidden = items.slice(limit)

  return (
    <div
      role="group"
      data-component-item="avatar-group"
      data-slot="avatar-group"
      className={cn(
        "flex items-center",
        size === 28
          ? "[&>*:not(:first-child)]:-ms-1.25"
          : "[&>*:not(:first-child)]:-ms-1.5",
        className
      )}
      {...props}
    >
      {visible}
      {hidden.length > 0 && Overflow ? (
        <Overflow hidden={hidden} size={size} />
      ) : null}
    </div>
  )
}

function ChevronGrabberVertical() {
  return (
    <svg
      aria-hidden="true"
      data-component-item="avatar-overflow-icon"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
    >
      <path
        d="M5.333 6 8 3.333 10.667 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M5.333 10 8 12.667 10.667 10"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export interface AvatarOverflowProps
  extends Omit<ButtonProps, "variant" | "size" | "shape" | "children"> {
  count: number
  size: AvatarGroupSize
}

function AvatarOverflow({
  count,
  size,
  className,
  ...props
}: AvatarOverflowProps) {
  return (
    <Button
      aria-label={`${count} more`}
      data-component-item="avatar-overflow"
      data-slot="avatar-overflow"
      iconLeft={<ChevronGrabberVertical />}
      shape="square"
      size={size === 32 ? "base" : "small"}
      variant="ghost"
      className={className}
      {...props}
    />
  )
}

const AvatarNamespace = Object.assign(Avatar, {
  Root: Avatar,
  Fallback: AvatarFallback,
  Group: AvatarGroup,
  Image: AvatarImage,
  Overflow: AvatarOverflow,
})

export {
  AvatarNamespace as Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  AvatarOverflow,
}
