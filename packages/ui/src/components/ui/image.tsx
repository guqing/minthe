"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "@/lib/cn"

type ImageLightboxContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  zoom: number
  setZoom: React.Dispatch<React.SetStateAction<number>>
  offset: { x: number; y: number }
  setOffset: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  pageImage: {
    src?: string
    srcSet?: string
    sizes?: string
    alt?: string
    width?: number
    height?: number
  }
  setPageImage: (image: ImageLightboxContextValue["pageImage"]) => void
  expandRef: React.RefObject<HTMLButtonElement | null>
}

const ImageLightboxContext =
  React.createContext<ImageLightboxContextValue | null>(null)

function useImageLightbox() {
  const value = React.useContext(ImageLightboxContext)
  if (!value) {
    throw new Error("ImageLightbox parts must be inside ImageLightbox")
  }
  return value
}

function readVisibleImage(trigger: HTMLElement) {
  const images = Array.from(trigger.querySelectorAll("img"))
  const visible =
    images.find((img) => {
      const style = getComputedStyle(img)
      return style.display !== "none" && style.visibility !== "hidden"
    }) ?? images[0]
  if (!visible) return {}
  return {
    src: visible.currentSrc || visible.getAttribute("src") || undefined,
    srcSet: visible.getAttribute("srcset") || undefined,
    sizes: visible.getAttribute("sizes") || undefined,
    alt: visible.getAttribute("alt") ?? undefined,
    width: visible.naturalWidth || Number(visible.getAttribute("width")) || undefined,
    height:
      visible.naturalHeight || Number(visible.getAttribute("height")) || undefined,
  }
}

type ImageLightboxRootProps = Omit<
  React.ComponentProps<typeof DialogPrimitive.Root>,
  "children" | "onOpenChange"
> & {
  onOpenChange?: (open: boolean) => void
  dir?: "ltr" | "rtl"
  viewTransition?: boolean | string
  children?: React.ReactNode
}

function ImageLightboxRoot({
  children,
  dir,
  viewTransition: _viewTransition,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: ImageLightboxRootProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const open = openProp ?? uncontrolledOpen
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [openProp, onOpenChange]
  )
  const [zoom, setZoom] = React.useState(1)
  const [offset, setOffset] = React.useState({ x: 0, y: 0 })
  const [pageImage, setPageImage] = React.useState<
    ImageLightboxContextValue["pageImage"]
  >({})
  const expandRef = React.useRef<HTMLButtonElement | null>(null)

  React.useEffect(() => {
    if (!open) {
      setZoom(1)
      setOffset({ x: 0, y: 0 })
    }
  }, [open])

  return (
    <ImageLightboxContext.Provider
      value={{
        open,
        setOpen: (next) => {
          if (!next) {
            expandRef.current?.focus({ preventScroll: true })
          }
          setOpen(next)
        },
        zoom,
        setZoom,
        offset,
        setOffset,
        pageImage,
        setPageImage,
        expandRef,
      }}
    >
      <DialogPrimitive.Root
        open={open}
        onOpenChange={(next) => setOpen(next)}
        {...props}
      >
        <span className="contents" dir={dir}>
          {children}
        </span>
      </DialogPrimitive.Root>
    </ImageLightboxContext.Provider>
  )
}

function ImageLightboxTrigger({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<"span">) {
  const ctx = useImageLightbox()
  return (
    <span
      data-slot="image-lightbox-trigger"
      data-component-item="image-lightbox-trigger"
      data-ramka-trigger=""
      className={cn(
        "contents cursor-zoom-in in-[a]:pointer-events-none",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        const visible = readVisibleImage(event.currentTarget)
        if (visible.src) ctx.setPageImage(visible)
        ctx.setOpen(true)
      }}
      {...props}
    >
      <span className="contents">{children}</span>
    </span>
  )
}

function ImageLightboxExpand({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useImageLightbox()
  return (
    <button
      ref={ctx.expandRef}
      data-slot="image-lightbox-expand"
      data-component-item="image-lightbox-expand"
      data-ramka-trigger=""
      data-variant="secondary"
      aria-expanded={ctx.open}
      aria-haspopup="dialog"
      tabIndex={0}
      type="button"
      className={cn(
        "inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden [a]:cursor-pointer data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 aria-busy:cursor-not-allowed [&_svg]:size-4 [&_svg]:shrink-0 h-7 py-1 bg-surface-main-surface-2 text-text-main-strong shadow-weak [&_:where(svg)]:text-icon-main-base [&_kbd]:bg-surface-main-surface-1 not-data-disabled:not-aria-busy:hover:bg-hover-base-surface-main-surface-2 data-active:bg-hover-base-surface-main-surface-2 data-popup-open:bg-hover-base-surface-main-surface-2 w-7 px-0 absolute end-2 top-2 z-10 not-focus-visible:pointer-events-none not-focus-visible:size-px not-focus-visible:overflow-hidden not-focus-visible:[clip-path:inset(50%)] in-[a]:hidden print:hidden",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        const trigger = event.currentTarget.parentElement?.querySelector(
          '[data-component-item="image-lightbox-trigger"]'
        )
        if (trigger) {
          const visible = readVisibleImage(trigger as HTMLElement)
          if (visible.src) ctx.setPageImage(visible)
        }
        ctx.setOpen(true)
      }}
      {...props}
    >
      {children}
    </button>
  )
}

function ImageLightboxPortal({
  children,
}: {
  children?: React.ReactNode
}) {
  return <DialogPrimitive.Portal>{children}</DialogPrimitive.Portal>
}

function ImageLightboxBackdrop({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="image-lightbox-backdrop"
      data-component-item="image-lightbox-backdrop"
      className={cn(
        "fixed inset-0 z-50 bg-surface-main-surface-0/90 transition-opacity motion-reduce:transition-none print:hidden",
        className
      )}
      {...props}
    />
  )
}

function ImageLightboxContent({
  className,
  children,
  onKeyDown,
  ...props
}: React.ComponentProps<"div">) {
  const ctx = useImageLightbox()

  return (
    <DialogPrimitive.Popup
      data-slot="image-lightbox-content"
      data-component-item="image-lightbox-content"
      role="dialog"
      className={cn(
        "fixed inset-0 z-50 flex flex-col bg-transparent opacity-0 outline-hidden transition-opacity data-open:opacity-100 motion-reduce:transition-none print:hidden",
        className
      )}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented) return
        if (event.key === "+" || event.key === "=") {
          event.preventDefault()
          ctx.setZoom((value) => Math.min(4, Math.round((value + 0.5) * 100) / 100))
        } else if (event.key === "-") {
          event.preventDefault()
          ctx.setZoom((value) => Math.max(0.5, Math.round((value - 0.5) * 100) / 100))
        } else if (event.key === "0") {
          event.preventDefault()
          ctx.setZoom(1)
          ctx.setOffset({ x: 0, y: 0 })
        } else if (event.key === "ArrowUp") {
          event.preventDefault()
          ctx.setOffset((value) => ({ ...value, y: value.y + 40 }))
        } else if (event.key === "ArrowDown") {
          event.preventDefault()
          ctx.setOffset((value) => ({ ...value, y: value.y - 40 }))
        } else if (event.key === "ArrowLeft") {
          event.preventDefault()
          ctx.setOffset((value) => ({ ...value, x: value.x + 40 }))
        } else if (event.key === "ArrowRight") {
          event.preventDefault()
          ctx.setOffset((value) => ({ ...value, x: value.x - 40 }))
        }
      }}
      {...props}
    >
      {children}
    </DialogPrimitive.Popup>
  )
}

function ImageLightboxViewport({
  className,
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  ...props
}: React.ComponentProps<"div"> & {
  src?: string
  srcSet?: string
  sizes?: string
  alt?: string
  width?: number
  height?: number
}) {
  const ctx = useImageLightbox()
  const resolved = {
    src: src ?? ctx.pageImage.src,
    srcSet: srcSet ?? (src ? undefined : ctx.pageImage.srcSet),
    sizes: sizes ?? (src ? undefined : ctx.pageImage.sizes),
    alt: alt ?? ctx.pageImage.alt,
    width: width ?? (src ? undefined : ctx.pageImage.width),
    height: height ?? (src ? undefined : ctx.pageImage.height),
  }
  const ratio =
    resolved.width && resolved.height
      ? resolved.width / resolved.height
      : 16 / 9
  const ratioCqh = `${(ratio * 100).toFixed(3)}cqh`

  return (
    <div
      data-slot="image-lightbox-viewport"
      data-component-item="image-lightbox-viewport"
      role="group"
      aria-label={resolved.alt}
      className={cn(
        "relative min-h-0 flex-1 overflow-hidden overscroll-contain [container-type:size]",
        className
      )}
      {...props}
    >
      <div
        data-ramka-slide=""
        className="flex h-full min-w-full flex-[0_0_100%] items-center justify-center py-8 md:px-8"
      >
        <div
          data-ramka-item=""
          role="group"
          aria-label={resolved.alt}
          className="flex size-full items-center justify-center"
        >
          <div
            style={{
              width: `min(100cqw, ${ratioCqh})`,
              aspectRatio:
                resolved.width && resolved.height
                  ? `${resolved.width} / ${resolved.height}`
                  : undefined,
              transform: `scale(${ctx.zoom}) translate(${ctx.offset.x}px, ${ctx.offset.y}px)`,
            }}
            className="relative grid shrink-0 place-items-center transition-transform duration-150 ease-out motion-reduce:transition-none"
          >
            {resolved.src || resolved.srcSet ? (
              <img
                alt={resolved.alt ?? ""}
                className="block size-full object-contain"
                draggable={false}
                height={resolved.height}
                loading="eager"
                sizes={resolved.sizes}
                src={resolved.src}
                srcSet={resolved.srcSet}
                width={resolved.width}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

const imageLightboxActionClass =
  "relative inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden [a]:cursor-pointer data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 aria-busy:cursor-not-allowed [&_svg]:size-4 [&_svg]:shrink-0 h-7 py-1 text-text-main-base [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:not-data-active:hover:bg-surface-hover-base data-popup-open:bg-surface-hover-base data-active:bg-surface-special-gray data-active:text-text-main-strong w-7 px-0"

function ImageLightboxActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="image-lightbox-actions"
      data-component-item="image-lightbox-actions"
      className={cn(
        "absolute end-3 top-[calc(0.75rem+env(safe-area-inset-top,0px))] z-1 flex gap-1 opacity-100 transition-[opacity,visibility] duration-200 motion-reduce:transition-none forced-colors:rounded-6 forced-colors:bg-[Canvas]",
        className
      )}
      {...props}
    />
  )
}

function ImageLightboxZoomOut({
  className,
  onClick,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useImageLightbox()
  return (
    <button
      data-slot="image-lightbox-zoom-out"
      data-component-item="image-lightbox-zoom-out"
      type="button"
      className={cn(imageLightboxActionClass, "max-md:hidden", className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        ctx.setZoom((value) => Math.max(0.5, Math.round((value - 0.5) * 100) / 100))
      }}
      {...props}
    />
  )
}

function ImageLightboxZoomIn({
  className,
  onClick,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useImageLightbox()
  return (
    <button
      data-slot="image-lightbox-zoom-in"
      data-component-item="image-lightbox-zoom-in"
      type="button"
      className={cn(imageLightboxActionClass, "max-md:hidden", className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        ctx.setZoom((value) => Math.min(4, Math.round((value + 0.5) * 100) / 100))
      }}
      {...props}
    />
  )
}

function ImageLightboxClose({
  className,
  onClick,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useImageLightbox()
  return (
    <button
      data-slot="image-lightbox-close"
      data-component-item="image-lightbox-close"
      type="button"
      className={cn(imageLightboxActionClass, className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        ctx.setOpen(false)
      }}
      {...props}
    />
  )
}

function Image({
  className,
  frame = false,
  children,
  ...props
}: React.ComponentProps<"figure"> & { frame?: boolean }) {
  return (
    <figure
      data-slot="image"
      data-component-item="image"
      data-component="image"
      data-frame={frame ? "" : undefined}
      className={cn(
        "m-0 flex min-w-0 flex-col gap-1 print:break-inside-avoid [--image-radius:var(--corner-box-6)]",
        frame &&
          "rounded-box-10 bg-surface-main-surface-sunken-1 p-1 [--image-radius:calc(var(--corner-box-10)-4px)] [print-color-adjust:exact] forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0",
        className
      )}
      {...props}
    >
      {children}
    </figure>
  )
}

function ImageMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="image-media"
      data-component-item="image-media"
      className={cn(
        "relative flex w-fit max-w-full min-w-0 [:where(&)_img]:m-0 [:where(&)_img]:block [:where(&)_img]:h-auto [:where(&)_img]:max-w-full [:where(&)_img]:rounded-(--image-radius,var(--corner-box-6))",
        className
      )}
      {...props}
    />
  )
}

function ImageCaption({
  className,
  dir,
  ...props
}: React.ComponentProps<"figcaption">) {
  return (
    <figcaption
      data-slot="image-caption"
      data-component-item="image-caption"
      dir={dir ?? "auto"}
      className={cn(
        "m-0 min-w-0 px-2 py-1.5 text-14-regular wrap-anywhere text-text-main-weak ltr:text-left rtl:text-right [&>p]:m-0 [&>p+p]:mt-2",
        className
      )}
      {...props}
    />
  )
}

const ImageLightbox = Object.assign(ImageLightboxRoot, {
  Root: ImageLightboxRoot,
  Trigger: ImageLightboxTrigger,
  Expand: ImageLightboxExpand,
  Portal: ImageLightboxPortal,
  Backdrop: ImageLightboxBackdrop,
  Content: ImageLightboxContent,
  Viewport: ImageLightboxViewport,
  Actions: ImageLightboxActions,
  ZoomOut: ImageLightboxZoomOut,
  ZoomIn: ImageLightboxZoomIn,
  Close: ImageLightboxClose,
})

const ImageNamespace = Object.assign(Image, {
  Root: Image,
  Caption: ImageCaption,
  Media: ImageMedia,
})

export {
  ImageNamespace as Image,
  ImageCaption,
  ImageLightbox,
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
}
