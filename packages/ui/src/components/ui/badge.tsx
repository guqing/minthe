import * as React from "react"
import { cn } from "@/lib/cn"

export type BadgeColor =
  | "gray"
  | "violet"
  | "sky"
  | "teal"
  | "plum"
  | "crimson"
  | "info"
  | "success"
  | "warning"
  | "destructive"

export type BadgeType = "default" | "color"
export type BadgeSize = "base" | "inline"

type LegacyBadgeVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "success"
  | "warning"
  | "info"

type ColorConfig = {
  alert: boolean
  color: string
  defaultColor: string
  spinner: string
  svg: string
  selection: string
  icon?: React.ReactNode
}

const AlertIcon = ({ d }: { d: string }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height="20"
    viewBox="0 0 20 20"
    width="20"
  >
    <path
      clipRule="evenodd"
      d={d}
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)

const INFO_PATH =
  "M4.43649 2.5H15.5635C15.7781 2.49999 15.9752 2.49997 16.1399 2.51343C16.3175 2.52794 16.5118 2.56116 16.7037 2.65895C16.9781 2.79877 17.2012 3.02186 17.3411 3.29627C17.4388 3.48819 17.4721 3.6825 17.4866 3.86011C17.5 4.02484 17.5 4.22191 17.5 4.43648V15.5635C17.5 15.7781 17.5 15.9752 17.4866 16.1399C17.4721 16.3175 17.4388 16.5118 17.3411 16.7037C17.2012 16.9781 16.9781 17.2012 16.7037 17.3411C16.5118 17.4388 16.3175 17.4721 16.1399 17.4866C15.9752 17.5 15.7781 17.5 15.5635 17.5H4.43648C4.22191 17.5 4.02485 17.5 3.86011 17.4866C3.6825 17.4721 3.48819 17.4388 3.29627 17.3411C3.02186 17.2012 2.79877 16.9781 2.65895 16.7037C2.56116 16.5118 2.52794 16.3175 2.51343 16.1399C2.49997 15.9752 2.49999 15.7781 2.5 15.5636V4.43649C2.49999 4.22193 2.49997 4.02484 2.51343 3.86011C2.52794 3.6825 2.56116 3.48819 2.65895 3.29627C2.79877 3.02186 3.02186 2.79877 3.29627 2.65895C3.48819 2.56116 3.6825 2.52794 3.86011 2.51343C4.02484 2.49997 4.22193 2.49999 4.43649 2.5ZM8.33334 9.16667C8.33334 8.82149 8.61316 8.54167 8.95834 8.54167H10C10.3452 8.54167 10.625 8.82149 10.625 9.16667L10.625 13.5417C10.625 13.8868 10.3452 14.1667 10 14.1667C9.65483 14.1667 9.375 13.8868 9.375 13.5417L9.375 9.79167H8.95834C8.61316 9.79167 8.33334 9.51184 8.33334 9.16667ZM10 6.04167C9.65482 6.04167 9.375 6.32149 9.375 6.66667C9.375 7.01185 9.65482 7.29167 10 7.29167C10.3452 7.29167 10.625 7.01185 10.625 6.66667C10.625 6.32149 10.3452 6.04167 10 6.04167Z"

const SUCCESS_PATH =
  "M4.43649 2.5C4.22194 2.49999 4.02484 2.49997 3.86011 2.51343C3.6825 2.52794 3.48819 2.56116 3.29627 2.65895C3.02186 2.79877 2.79877 3.02186 2.65895 3.29627C2.56116 3.48819 2.52794 3.6825 2.51343 3.86011C2.49997 4.02484 2.49999 4.22189 2.5 4.43644V15.5635C2.49999 15.7781 2.49997 15.9752 2.51343 16.1399C2.52794 16.3175 2.56116 16.5118 2.65895 16.7037C2.79877 16.9781 3.02186 17.2012 3.29627 17.3411C3.48819 17.4388 3.6825 17.4721 3.86011 17.4866C4.02483 17.5 4.22187 17.5 4.43641 17.5H15.5635C15.7781 17.5 15.9752 17.5 16.1399 17.4866C16.3175 17.4721 16.5118 17.4388 16.7037 17.3411C16.9781 17.2012 17.2012 16.9781 17.3411 16.7037C17.4388 16.5118 17.4721 16.3175 17.4866 16.1399C17.5 15.9752 17.5 15.7781 17.5 15.5635V4.43648C17.5 4.22191 17.5 4.02485 17.4866 3.86011C17.4721 3.6825 17.4388 3.48819 17.3411 3.29627C17.2012 3.02186 16.9781 2.79877 16.7037 2.65895C16.5118 2.56116 16.3175 2.52794 16.1399 2.51343C15.9752 2.49997 15.7781 2.49999 15.5636 2.5H4.43649ZM13.3559 8.70377C13.6 8.45969 13.6 8.06397 13.3559 7.81989C13.1118 7.57581 12.7161 7.57581 12.472 7.81989L9.16398 11.1279L7.93926 9.90322C7.69518 9.65914 7.29945 9.65914 7.05537 9.90322C6.8113 10.1473 6.8113 10.543 7.05537 10.7871L8.72204 12.4538C8.96612 12.6978 9.36185 12.6978 9.60592 12.4538L13.3559 8.70377Z"

const WARNING_PATH =
  "M4.43649 2.5C4.22193 2.49999 4.02484 2.49997 3.86011 2.51343C3.6825 2.52794 3.48819 2.56116 3.29627 2.65895C3.02186 2.79877 2.79877 3.02186 2.65895 3.29627C2.56116 3.48819 2.52794 3.6825 2.51343 3.86011C2.49997 4.02484 2.49999 4.22189 2.5 4.43644V15.5635C2.49999 15.7781 2.49997 15.9752 2.51343 16.1399C2.52794 16.3175 2.56116 16.5118 2.65895 16.7037C2.79877 16.9781 3.02186 17.2012 3.29627 17.3411C3.48819 17.4388 3.6825 17.4721 3.86011 17.4866C4.02485 17.5 4.22191 17.5 4.43648 17.5H15.5635C15.7781 17.5 15.9752 17.5 16.1399 17.4866C16.3175 17.4721 16.5118 17.4388 16.7037 17.3411C16.9781 17.2012 17.2012 16.9781 17.3411 16.7037C17.4388 16.5118 17.4721 16.3175 17.4866 16.1399C17.5 15.9752 17.5 15.7781 17.5 15.5635V4.43648C17.5 4.22191 17.5 4.02484 17.4866 3.86011C17.4721 3.6825 17.4388 3.48819 17.3411 3.29627C17.2012 3.02186 16.9781 2.79877 16.7037 2.65895C16.5118 2.56116 16.3175 2.52794 16.1399 2.51343C15.9752 2.49997 15.7781 2.49999 15.5636 2.5H4.43649ZM7.2978 9.37519C6.95262 9.37519 6.6728 9.65501 6.6728 10.0002C6.6728 10.3454 6.95262 10.6252 7.2978 10.6252H12.7083C13.0535 10.6252 13.3333 10.3454 13.3333 10.0002C13.3333 9.65501 13.0535 9.37519 12.7083 9.37519H7.2978Z"

const DESTRUCTIVE_PATH =
  "M4.43649 2.5C4.22193 2.49999 4.02484 2.49997 3.86011 2.51343C3.6825 2.52794 3.48819 2.56116 3.29627 2.65895C3.02186 2.79877 2.79877 3.02186 2.65895 3.29627C2.56116 3.48819 2.52794 3.6825 2.51343 3.86011C2.49997 4.02484 2.49999 4.22189 2.5 4.43644V15.5635C2.49999 15.7781 2.49997 15.9752 2.51343 16.1399C2.52794 16.3175 2.56116 16.5118 2.65895 16.7037C2.79877 16.9781 3.02186 17.2012 3.29627 17.3411C3.48819 17.4388 3.6825 17.4721 3.86011 17.4866C4.02485 17.5 4.22191 17.5 4.43648 17.5H15.5635C15.7781 17.5 15.9752 17.5 16.1399 17.4866C16.3175 17.4721 16.5118 17.4388 16.7037 17.3411C16.9781 17.2012 17.2012 16.9781 17.3411 16.7037C17.4388 16.5118 17.4721 16.3175 17.4866 16.1399C17.5 15.9752 17.5 15.7781 17.5 15.5635V4.43648C17.5 4.22191 17.5 4.02485 17.4866 3.86011C17.4721 3.6825 17.4388 3.48819 17.3411 3.29627C17.2012 3.02186 16.9781 2.79877 16.7037 2.65895C16.5118 2.56116 16.3175 2.52794 16.1399 2.51343C15.9752 2.49997 15.7781 2.49999 15.5636 2.5H4.43649ZM7.94195 7.05806C7.69787 6.81398 7.30214 6.81398 7.05806 7.05806C6.81398 7.30214 6.81398 7.69786 7.05806 7.94194L9.11612 10L7.05806 12.0581C6.81398 12.3021 6.81398 12.6979 7.05806 12.9419C7.30214 13.186 7.69787 13.186 7.94195 12.9419L10 10.8839L12.0581 12.9419C12.3021 13.186 12.6979 13.186 12.9419 12.9419C13.186 12.6979 13.186 12.3021 12.9419 12.0581L10.8839 10L12.9419 7.94194C13.186 7.69786 13.186 7.30214 12.9419 7.05806C12.6979 6.81398 12.3021 6.81398 12.0581 7.05806L10 9.11612L7.94195 7.05806Z"

const COLOR_CONFIG: Record<BadgeColor, ColorConfig> = {
  gray: {
    alert: false,
    color: "bg-surface-special-gray text-text-special-gray",
    defaultColor: "bg-surface-main-surface-sunken-1 text-text-main-base",
    spinner:
      "[--spinner-arc:var(--text-special-gray)] [--spinner-track:var(--stroke-main-strong)]",
    svg: "[&_svg]:text-icon-special-gray",
    selection:
      "selection:bg-text-special-gray selection:text-gray-2",
  },
  violet: {
    alert: false,
    color: "bg-surface-special-violet text-text-special-violet",
    defaultColor: "bg-surface-main-surface-sunken-1 text-text-main-base",
    spinner:
      "[--spinner-arc:var(--text-special-violet)] [--spinner-track:var(--violet-a7)]",
    svg: "[&_svg]:text-icon-special-violet",
    selection:
      "selection:bg-text-special-violet selection:text-violet-3",
  },
  sky: {
    alert: false,
    color: "bg-surface-special-sky text-text-special-sky",
    defaultColor: "bg-surface-main-surface-sunken-1 text-text-main-base",
    spinner:
      "[--spinner-arc:var(--text-special-sky)] [--spinner-track:var(--sky-a7)]",
    svg: "[&_svg]:text-icon-special-sky",
    selection: "selection:bg-text-special-sky selection:text-sky-3",
  },
  teal: {
    alert: false,
    color: "bg-surface-special-teal text-text-special-teal",
    defaultColor: "bg-surface-main-surface-sunken-1 text-text-main-base",
    spinner:
      "[--spinner-arc:var(--text-special-teal)] [--spinner-track:var(--teal-a7)]",
    svg: "[&_svg]:text-icon-special-teal",
    selection: "selection:bg-text-special-teal selection:text-teal-3",
  },
  plum: {
    alert: false,
    color: "bg-surface-special-plum text-text-special-plum",
    defaultColor: "bg-surface-main-surface-sunken-1 text-text-main-base",
    spinner:
      "[--spinner-arc:var(--text-special-plum)] [--spinner-track:var(--plum-a7)]",
    svg: "[&_svg]:text-icon-special-plum",
    selection: "selection:bg-text-special-plum selection:text-plum-3",
  },
  crimson: {
    alert: false,
    color: "bg-surface-special-crimson text-text-special-crimson",
    defaultColor: "bg-surface-main-surface-sunken-1 text-text-main-base",
    spinner:
      "[--spinner-arc:var(--text-special-crimson)] [--spinner-track:var(--crimson-a7)]",
    svg: "[&_svg]:text-icon-special-crimson",
    selection:
      "selection:bg-text-special-crimson selection:text-crimson-3",
  },
  info: {
    alert: true,
    color: "bg-surface-alert-info text-text-alert-info",
    defaultColor: "bg-surface-main-surface-sunken-1 text-text-main-base",
    spinner:
      "[--spinner-arc:var(--text-alert-info)] [--spinner-track:var(--stroke-alert-info-strong)]",
    svg: "[&_svg]:text-icon-alert-info",
    selection: "selection:bg-text-alert-info selection:text-blue-3",
    icon: <AlertIcon d={INFO_PATH} />,
  },
  success: {
    alert: true,
    color: "bg-surface-alert-success text-icon-alert-success",
    defaultColor: "bg-surface-main-surface-sunken-1 text-text-main-base",
    spinner:
      "[--spinner-arc:var(--text-alert-success)] [--spinner-track:var(--stroke-alert-success-strong)]",
    svg: "[&_svg]:text-icon-alert-success",
    selection: "selection:bg-text-alert-success selection:text-green-3",
    icon: <AlertIcon d={SUCCESS_PATH} />,
  },
  warning: {
    alert: true,
    color: "bg-surface-alert-warning text-text-alert-warning",
    defaultColor: "bg-surface-main-surface-sunken-1 text-text-main-base",
    spinner:
      "[--spinner-arc:var(--text-alert-warning)] [--spinner-track:var(--stroke-alert-warning-strong)]",
    svg: "[&_svg]:text-icon-alert-warning",
    selection: "selection:bg-text-alert-warning selection:text-orange-3",
    icon: <AlertIcon d={WARNING_PATH} />,
  },
  destructive: {
    alert: true,
    color: "bg-surface-alert-destructive text-text-alert-destructive",
    defaultColor: "bg-surface-main-surface-sunken-1 text-text-main-base",
    spinner:
      "[--spinner-arc:var(--text-alert-destructive)] [--spinner-track:var(--stroke-alert-destructive-strong)]",
    svg: "[&_svg]:text-icon-alert-destructive",
    selection:
      "selection:bg-text-alert-destructive selection:text-red-3",
    icon: <AlertIcon d={DESTRUCTIVE_PATH} />,
  },
}

const ACCORDION_OVERRIDE =
  "[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0"

const INLINE_CLASSES =
  "whitespace-nowrap *:data-[component-item=badge-label]:inline-block *:data-[component-item=badge-label]:max-w-[min(13.875rem,100%)] *:data-[component-item=badge-label]:align-top *:data-[component-item=badge-label]:not-first:max-w-[min(12.75rem,calc(100%-1.0625rem))] [&>:not([data-component-item=badge-label])]:inline-block [&>:not([data-component-item=badge-label])]:align-top [&>:not([data-component-item=badge-label])]:not-last:me-0.5 inline-block"

const INLINE_TEXT_PADDING = "px-1 py-px [&>:not([data-component-item=badge-label])]:my-0.5"
const INLINE_ICON_PADDING = "p-0.75 leading-0"

export interface BadgeProps
  extends Omit<React.ComponentProps<"span">, "color"> {
  size?: BadgeSize | "small"
  color?: BadgeColor
  type?: BadgeType
  icon?: React.ReactNode
  /** @deprecated Use `color` and `type`. */
  variant?: LegacyBadgeVariant
}

function Badge({
  className,
  size = "base",
  color: colorProp,
  type: typeProp,
  icon,
  variant,
  children,
  ...props
}: BadgeProps) {
  let color: BadgeColor = colorProp ?? "gray"
  let type: BadgeType | undefined = typeProp
  if (variant && !colorProp) {
    switch (variant) {
      case "secondary":
        color = "gray"
        type ??= "default"
        break
      case "outline":
      case "ghost":
      case "default":
        color = "gray"
        type ??= "default"
        break
      case "destructive":
        color = "destructive"
        type ??= "color"
        break
      case "success":
        color = "success"
        type ??= "color"
        break
      case "warning":
        color = "warning"
        type ??= "color"
        break
      case "info":
        color = "info"
        type ??= "color"
        break
    }
  }
  const config = COLOR_CONFIG[color]
  const resolvedType: BadgeType =
    type ?? (config.alert ? "color" : "default")
  const resolvedSize: BadgeSize = size === "inline" ? "inline" : "base"

  const hasChildren = children !== undefined && children !== null
  const resolvedIcon =
    icon === null
      ? null
      : icon !== undefined
        ? icon
        : config.alert
          ? config.icon
          : null
  const iconOnly = !hasChildren && resolvedIcon !== null && resolvedIcon !== undefined

  return (
    <span
      data-component-item="badge"
      data-slot="badge"
      data-folium-inline=""
      role={iconOnly ? "img" : undefined}
      className={cn(
        "w-fit max-w-57.5 items-center justify-center rounded-4 align-middle text-13-bold [print-color-adjust:exact] forced-colors:border [--folium-strong:currentColor] [&_svg]:size-4 [&_svg]:shrink-0",
        config.spinner,
        config.svg,
        resolvedSize === "base"
          ? cn(
              "inline-flex gap-1",
              iconOnly ? "p-1.5" : "px-1.5 py-1",
              resolvedType === "default"
                ? cn(config.defaultColor, ACCORDION_OVERRIDE)
                : cn(config.color, config.selection)
            )
          : cn(
              INLINE_CLASSES,
              iconOnly ? INLINE_ICON_PADDING : INLINE_TEXT_PADDING,
              resolvedType === "default"
                ? cn(config.defaultColor, ACCORDION_OVERRIDE)
                : cn(config.color, config.selection)
            ),
        className
      )}
      {...props}
    >
      {resolvedIcon}
      {hasChildren ? (
        <span
          className="truncate px-0.5 [&>svg]:me-1 [&>svg]:inline-block [&>svg]:align-[-0.1875em]"
          data-component-item="badge-label"
          dir="auto"
        >
          {children}
        </span>
      ) : null}
    </span>
  )
}

const BadgeNamespace = Object.assign(Badge, {
  Root: Badge,
})

export { BadgeNamespace as Badge }
