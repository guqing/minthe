"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "@/lib/cn"
import { SquareInfo, tooltipInfoButtonClass } from "@/lib/field-parts"

function TooltipProvider({
  delay = 0,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1.5 text-meta-sm text-background shadow-base",
            "data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}


function TooltipInfo({
  children,
  disabled = false,
}: {
  children: string
  disabled?: boolean
}) {
  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger
        delay={150}
        disabled={disabled}
        render={
          <button
            type="button"
            aria-label={children}
            data-component-item="tooltip-info"
            className={cn(tooltipInfoButtonClass, "disabled:pointer-events-none")}
          />
        }
      >
        <SquareInfo
          className="size-4 text-icon-main-weaker"
          data-component-item="tooltip-info-icon"
        />
      </TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Positioner
          data-component-item="tooltip-positioner"
          side="top"
          sideOffset={6}
          className="z-50 print:hidden"
        >
          <TooltipPrimitive.Popup
            data-component-item="tooltip-popup"
            className="flex max-w-57.5 origin-(--transform-origin) flex-col items-start gap-0.5 rounded-box-6 bg-surface-main-surface-3 px-2 py-1 text-text-main-strong shadow-strong forced-colors:border [&_kbd]:bg-surface-main-surface-1"
          >
            <div
              className="text-13-regular"
              data-component-item="tooltip-description"
            >
              {children}
            </div>
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  )
}

export { Tooltip, TooltipContent, TooltipInfo, TooltipProvider, TooltipTrigger }
