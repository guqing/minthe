"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/cn"

type ImageLoadingStatus = "idle" | "loading" | "loaded" | "error"

type AvatarContextValue = {
  loadingStatus: ImageLoadingStatus
  setLoadingStatus: React.Dispatch<React.SetStateAction<ImageLoadingStatus>>
  setHasImage: React.Dispatch<React.SetStateAction<boolean>>
}

const AvatarContext = React.createContext<AvatarContextValue | null>(null)

const avatarVariants = cva(
  "group/avatar relative inline-flex shrink-0 overflow-hidden rounded-sm bg-muted align-middle select-none",
  {
    variants: {
      size: {
        xs: "size-4",
        sm: "size-6",
        md: "size-8",
        lg: "size-10",
        xl: "size-12",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

export type AvatarSize = NonNullable<VariantProps<typeof avatarVariants>["size"]>

export interface AvatarProps extends AvatarPrimitive.Root.Props {
  size?: AvatarSize
}

function Avatar({
  className,
  size = "md",
  children,
  ...props
}: AvatarProps) {
  const [loadingStatus, setLoadingStatus] =
    React.useState<ImageLoadingStatus>("idle")
  const [hasImage, setHasImage] = React.useState(false)
  const loading =
    hasImage && (loadingStatus === "idle" || loadingStatus === "loading")

  const contextValue = React.useMemo(
    () => ({ loadingStatus, setLoadingStatus, setHasImage }),
    [loadingStatus]
  )

  return (
    <AvatarContext.Provider value={contextValue}>
      <AvatarPrimitive.Root
        data-slot="avatar"
        data-size={size}
        data-loading={loading ? "" : undefined}
        data-image-status={loadingStatus}
        className={cn(avatarVariants({ size }), className)}
        {...props}
      >
        {children}
        {loading ? (
          <span
            data-slot="avatar-shimmer"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 animate-pulse bg-muted"
          />
        ) : null}
      </AvatarPrimitive.Root>
    </AvatarContext.Provider>
  )
}

function AvatarImage({
  className,
  onLoadingStatusChange,
  keepMounted,
  ...props
}: AvatarPrimitive.Image.Props) {
  const context = React.useContext(AvatarContext)
  const setHasImage = context?.setHasImage

  React.useEffect(() => {
    setHasImage?.(true)
    return () => setHasImage?.(false)
  }, [setHasImage])

  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      keepMounted={keepMounted}
      onLoadingStatusChange={(status) => {
        context?.setLoadingStatus(status)
        onLoadingStatusChange?.(status)
      }}
      className={cn(
        "size-full object-cover",
        keepMounted && "data-[loading]:opacity-0 data-[error]:hidden",
        className
      )}
      {...props}
    />
  )
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ""
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (
    parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
  ).toUpperCase()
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
    children ?? (name ? getInitials(name) : null)

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center bg-muted text-meta-sm leading-none text-muted-foreground uppercase",
        "[&_svg]:size-3",
        "group-data-[size=xs]/avatar:[&_svg]:size-2.5",
        "group-data-[size=sm]/avatar:[&_svg]:size-3",
        "group-data-[size=md]/avatar:[&_svg]:size-4",
        "group-data-[size=lg]/avatar:[&_svg]:size-5",
        "group-data-[size=xl]/avatar:[&_svg]:size-6",
        className
      )}
      {...props}
    >
      {content}
    </AvatarPrimitive.Fallback>
  )
}

function AvatarGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "flex items-center [&>[data-slot=avatar]]:rounded-sm [&>[data-slot=avatar]]:ring-2 [&>[data-slot=avatar]]:ring-background [&>[data-slot=avatar]:not(:first-child)]:-ml-1.5",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  avatarVariants,
}
